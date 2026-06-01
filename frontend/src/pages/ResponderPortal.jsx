import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldAlert, MapPin, Activity, Phone, User, Navigation } from 'lucide-react';
import axios from 'axios';

export default function ResponderPortal() {
  const { eventId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/auth/public-event/${eventId}`);
        setData(res.data);
      } catch (err) { console.error("Event Expired or Invalid"); }
    };
    fetchEvent();
  }, [eventId]);

  if (!data) return <div className="min-h-screen bg-[#020617] flex items-center justify-center text-rose-500 font-black italic">LINKING TO EMERGENCY SATELLITE...</div>;

  return (
    <div className="min-h-screen bg-[#020617] p-4 lg:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10 bg-rose-600 p-6 rounded-3xl shadow-[0_0_30px_rgba(225,29,72,0.3)] border border-rose-400/30">
          <div className="flex items-center gap-4">
            <ShieldAlert size={40} className="text-white animate-bounce" />
            <div>
              <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter">Responder Link</h1>
              <p className="text-rose-100 text-xs font-bold uppercase tracking-widest">Priority 1: Active Cardiac SOS</p>
            </div>
          </div>
          <div className="bg-black/20 px-4 py-2 rounded-xl border border-white/20 text-white font-black text-xs">
            EVENT_ID: {eventId}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Patient Details */}
          <div className="glass p-8 rounded-[2.5rem] border border-white/5 shadow-2xl space-y-8">
            <div>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4">Target Identity</p>
                <div className="flex items-center gap-4">
                    <div className="bg-rose-500/20 p-4 rounded-full text-rose-500"><User size={28}/></div>
                    <div>
                        <p className="text-2xl font-black text-white italic">{data.full_name}</p>
                        <p className="text-slate-400 font-medium">{data.phone}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Activity size={14} className="text-rose-500"/> Reported Symptoms
                </p>
                <div className="flex flex-wrap gap-2">
                    {data.symptom_list?.split(', ').map(s => (
                        <span key={s} className="bg-rose-600/10 border border-rose-500/30 px-3 py-1.5 rounded-lg text-rose-400 font-bold text-[10px] uppercase">{s}</span>
                    ))}
                </div>
            </div>
          </div>

          {/* Tactical Map */}
          <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-4 border-4 border-white/5 relative overflow-hidden min-h-[450px] shadow-2xl">
             <div className="absolute top-8 left-8 z-10 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-emerald-500/30 flex items-center gap-3">
                <Navigation className="text-emerald-500 animate-spin" size={16}/>
                <span className="text-emerald-400 font-black text-[10px] uppercase tracking-widest">Target_Location_Locked</span>
             </div>
             
             <iframe 
                title="Responder Map"
                width="100%" height="100%"
                className="rounded-[2rem] grayscale invert contrast-125 opacity-70"
                src={`https://www.google.com/maps?q=${data.latitude},${data.longitude}&z=17&output=embed`}
             />
          </div>
        </div>
      </div>
    </div>
  );
}