const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

// Force load .env from the correct directory
require('dotenv').config({ path: path.join(__dirname, '.env') });

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Link Routes
app.use('/api/auth', authRoutes);

// Health Check
app.get('/', (req, res) => {
    res.send('<h1>PulseGuard Backend is Online</h1>');
});

app.listen(PORT, () => {
    console.log(`[SERVER] Command Terminal live at http://localhost:${PORT}`);
});