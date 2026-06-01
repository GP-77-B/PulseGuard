import React, { useState, useEffect } from 'react';
import { ArrowLeft, UserPlus, Phone, ShieldCheck, Trash2, Radio } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // Get the Commander's identity
  const user = JSON.parse(localStorage.getItem('user'));

  // 1. FETCH SECURE CONTACTS FROM DATABASE
  const fetchContacts = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/auth/contacts/${user.id}`);
      setContacts(res.data);
    } catch (err) {
      console.error("Communication link to database failed.");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // 2. LINK NEW RESPONDER (SAVE TO MYSQL)
  const handleAddContact = async () => {
    if (!name || !phone) return alert("All data fields must be populated.");
    if (!phone.startsWith('+')) return alert("Phone must include country code (e.g., +91)");

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/add-contact', {
        user_id: user.id,
        name: name,
        phone: phone
      });
      setName(""); setPhone("");
      fetchContacts(); // Refresh the list
    } catch (err) {
      alert("Failed to secure contact. System check required.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] p-6 lg:p-12 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        
        {/* Navigation */}
        <button 
          onClick={() => navigate('/dashboard')} 
          className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all font-black tracking-widest text-[10px] uppercase mb-10"
        >
          <ArrowLeft size={16} /> Back to Terminal
        </button>

        <div className="glass p-10 rounded-[3rem] border border-white/5 shadow-2xl">
          <header className="mb-10">
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter flex items-center gap-4">
               <Radio className="text-rose-500 animate-pulse" /> Emergency Responders
            </h2>
            <p className="text-slate-500 font-medium mt-2">Link trusted contacts for immediate SOS broadcast.</p>
          </header>

          {/* INPUT FIELDS */}
          <div className="space-y-4 mb-12">
            <div className="relative group">
                <input 
                    placeholder="RESPONDER NAME" 
                    className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-rose-500/50 transition-all font-bold placeholder:text-slate-700" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                />
            </div>
            <div className="relative group">
                <input 
                    placeholder="PHONE (+91...)" 
                    className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-rose-500/50 transition-all font-bold placeholder:text-slate-700" 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                />
            </div>
            <button 
                onClick={handleAddContact} 
                disabled={loading}
                className="w-full bg-rose-600 hover:bg-rose-500 text-white py-5 rounded-[1.5rem] font-black tracking-widest uppercase transition-all shadow-xl shadow-rose-900/20 active:scale-95"
            >
                {loading ? "SYNCING..." : "LINK RESPONDER"}
            </button>
          </div>

          {/* CONTACT LIST */}
          <div className="space-y-4">
            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">Linked Neural Network</h3>
            
            {contacts.length === 0 ? (
                <div className="text-center py-10 bg-white/5 rounded-3xl border border-dashed border-white/10 text-slate-500 italic text-sm">
                    No active responders found. Network offline.
                </div>
            ) : (
                contacts.map((c, i) => (
                    <div key={i} className="flex justify-between items-center p-6 bg-white/5 rounded-[2rem] border border-white/5 group hover:border-rose-500/30 transition-all animate-in">
                        <div className="flex items-center gap-5">
                            <div className="bg-slate-800 p-4 rounded-2xl text-rose-500 group-hover:bg-rose-600 group-hover:text-white transition-all shadow-lg">
                                <Phone size={20}/>
                            </div>
                            <div>
                                <p className="font-black text-white text-lg uppercase tracking-tight italic">{c.contact_name}</p>
                                <p className="text-xs text-slate-500 font-bold tracking-widest">{c.phone_number}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-[10px] font-black">
                                <ShieldCheck size={12}/> ACTIVE
                            </div>
                        </div>
                    </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}