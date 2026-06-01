const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Groq } = require('groq-sdk');
const twilio = require('twilio');

// --- INITIALIZATION ---
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const twilioClient = new twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

// --- 1. USER REGISTRATION ---
exports.register = async (req, res) => {
    const { full_name, email, password, phone } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await db.execute(
            'INSERT INTO users (full_name, email, password, phone) VALUES (?, ?, ?, ?)',
            [full_name, email, hashedPassword, phone]
        );
        console.log(`[AUTH] New User Registered: ${email}`);
        res.status(201).json({ message: "Registered Successfully" });
    } catch (err) { 
        console.error("[REG ERROR]:", err.message);
        res.status(500).json({ error: "Registration Failed" }); 
    }
};

// --- 2. USER LOGIN ---
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) return res.status(404).json({ message: "Account not found" });
        
        const isMatch = await bcrypt.compare(password, users[0].password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: users[0].id }, 'PULSEGUARD_SECRET', { expiresIn: '24h' });
        console.log(`[AUTH] Login Success: ${users[0].full_name}`);
        res.status(200).json({ token, user: { id: users[0].id, name: users[0].full_name, email: users[0].email } });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// --- 3. CONTACTS MANAGEMENT ---
exports.addContact = async (req, res) => {
    const { user_id, name, phone } = req.body;
    try {
        await db.execute('INSERT INTO emergency_contacts (user_id, contact_name, phone_number) VALUES (?, ?, ?)', [user_id, name, phone]);
        console.log(`[DB] Contact Linked: ${name} for User: ${user_id}`);
        res.status(200).json({ message: "Contact Linked" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getContacts = async (req, res) => {
    try {
        const [contacts] = await db.execute('SELECT * FROM emergency_contacts WHERE user_id = ?', [req.params.user_id]);
        res.status(200).json(contacts);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// --- 4. SOS TRIGGER (DB LOGGING) ---
exports.triggerEmergency = async (req, res) => {
    const { user_id, symptoms, lat, lng } = req.body;
    try {
        // Log main event
        const [event] = await db.execute(
            'INSERT INTO emergency_events (user_id, latitude, longitude, status) VALUES (?, ?, ?, ?)', 
            [user_id, lat || 0.0, lng || 0.0, 'Active']
        );
        const eventId = event.insertId;

        // Log symptoms linked to event
        if (symptoms && symptoms.length > 0) {
            for (let s of symptoms) {
                await db.execute('INSERT INTO selected_symptoms (event_id, symptom_name) VALUES (?, ?)', [eventId, s]);
            }
        }
        console.log(`[ALERT] SOS Logged in Database. Event_ID: ${eventId}`);
        res.status(200).json({ message: "Emergency Response Initiated", eventId });
    } catch (err) { 
        console.error("[TRIGGER ERROR]:", err.message);
        res.status(500).json({ error: err.message }); 
    }
};

// --- 5. CLOUD COMMUNICATION (TWILIO SMS) ---
exports.sendEmergencySMS = async (req, res) => {
    const { user_id, location } = req.body;
    try {
        const [user] = await db.execute('SELECT full_name FROM users WHERE id = ?', [user_id]);
        const [contacts] = await db.execute('SELECT phone_number FROM emergency_contacts WHERE user_id = ?', [user_id]);

        if (contacts.length === 0) {
            console.warn("[TWILIO] Aborted: No contacts found for user.");
            return res.status(404).json({ message: "No contacts found" });
        }

        const userName = user[0].full_name;
        const smsBody = `PULSEGUARD SOS: ${userName} is in critical condition! Current GPS: ${location}`;

        // Fixed the 'twitive' typo here
        const smsPromises = contacts.map(c => twilioClient.messages.create({
            body: smsBody, 
            from: process.env.TWILIO_PHONE, 
            to: c.phone_number
        }));

        await Promise.all(smsPromises);
        console.log(`[TWILIO] SUCCESS: SMS broadcast sent to ${contacts.length} responders.`);
        res.status(200).json({ message: "Cloud Broadcast Success" });
    } catch (err) { 
        console.error("[TWILIO ERROR]:", err.message);
        res.status(500).json({ error: "SMS Failure" }); 
    }
};

// --- 6. NEURAL AI ASSISTANT (GROQ) ---
exports.getAIAdvice = async (req, res) => {
    const { symptoms } = req.body;
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "You are PulseGuard AI, a cardiac assistant. Give brief, urgent advice. End with DISCLAIMER." },
                { role: "user", content: `Symptoms: ${symptoms}` }
            ],
            model: "llama-3.3-70b-versatile", // Latest LPU model
        });
        res.status(200).json({ advice: chatCompletion.choices[0].message.content });
    } catch (err) { 
        console.error("[GROQ ERROR]:", err.message);
        res.status(500).json({ error: "AI Link severed" }); 
    }
};

// --- 7. PUBLIC RESPONDER DATA ---
exports.getEventDetails = async (req, res) => {
    try {
        const [details] = await db.execute(`
            SELECT e.*, u.full_name, u.phone, GROUP_CONCAT(s.symptom_name SEPARATOR ', ') as symptom_list
            FROM emergency_events e
            JOIN users u ON e.user_id = u.id
            LEFT JOIN selected_symptoms s ON e.id = s.event_id
            WHERE e.id = ?
            GROUP BY e.id
        `, [req.params.eventId]);
        res.status(200).json(details[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// --- 8. SYSTEM HISTORY LOGS ---
exports.getLogs = async (req, res) => {
    try {
        const [logs] = await db.execute(`
            SELECT e.*, GROUP_CONCAT(s.symptom_name SEPARATOR ', ') as symptom_list
            FROM emergency_events e
            LEFT JOIN selected_symptoms s ON e.id = s.event_id
            WHERE e.user_id = ?
            GROUP BY e.id ORDER BY e.created_at DESC
        `, [req.params.user_id]);
        res.status(200).json(logs);
    } catch (err) { res.status(500).json({ error: err.message }); }
};