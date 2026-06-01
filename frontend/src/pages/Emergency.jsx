import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Loader2, CheckCircle2, Navigation, Radio } from 'lucide-react';
import axios from 'axios';

export default function Emergency() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState(["Initializing SOS Broadcast...", "Syncing Satellite Link..."]);
  const [coords, setCoords] = useState({ lat: 0, lng: 0 });
  const [isSent, setIsSent] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    // 1. GET GPS
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      setCoords({ lat: latitude, lng: longitude });
      setLogs(prev => [...prev, "GPS Signal Locked: Sending SOS..."]);
      
      const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

      // 2. TRIGGER SMS
      try {
        console.log("Sending SOS request to backend...");
        const res = await axios.post('http://localhost:5000/api/auth/send-emergency-sms', {
          user_id: user.id,
          location: mapsLink
        });
        if(res.status === 200) {
            setLogs(prev => [...prev, "SUCCESS: SOS Signals Delivered."]);
            setIsSent(true);
        }
      } catch (err) {
        console.error("SMS Request Failed:", err);
        setLogs(prev => [...prev, "ERROR: SMS Relay failure. Check system link."]);
      }
    }, (err) => {
        setLogs(prev => [...prev, "ERROR: GPS Signal Blocked."]);
    });
  }, [user.id]);

  return (
    <div className="min-h-screen bg-rose-700 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-500 to-rose-900 animate-pulse"></div>
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex flex-col justify-center">
            <h1 className="text-7xl font-black text-white italic uppercase mb-8">SOS Active</h1>
            <div className="bg-slate-900/90 backdrop-blur-2xl rounded-[3rem] p-8 border border-white/10 space-y-5 shadow-2xl">
                <div className="space-y-4 h-64 overflow-y-auto">
                    {logs.map((log, i) => (
                        <div key={i} className="flex gap-4 items-center font-bold text-slate-300 animate-in">
                            <CheckCircle2 className={log.includes("ERROR") ? "text-rose-500" : "text-emerald-500"} size={20}/> 
                            <span className="text-xs uppercase tracking-widest">{log}</span>
                        </div>
                    ))}
                </div>
                <button onClick={() => navigate('/dashboard')} className="w-full bg-white text-slate-900 py-6 rounded-3xl font-black text-xl hover:bg-rose-500 hover:text-white transition-all">CANCEL SOS</button>
            </div>
        </div>
        <div className="bg-slate-900 rounded-[3rem] p-4 border-4 border-white/10 relative overflow-hidden min-h-[400px]">
            {coords.lat !== 0 && (
                <iframe title="Map" width="100%" height="100%" className="grayscale invert opacity-70" src={`https://www.google.com/maps?q=${coords.lat},${coords.lng}&z=16&output=embed`} />
            )}
        </div>
      </div>
    </div>
  );
}