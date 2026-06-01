import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowLeft, AlertCircle, ShieldAlert } from 'lucide-react';
import axios from 'axios';

const symptomsList = ["Chest Pain", "Shortness of Breath", "Jaw/Neck Pain", "Arm/Shoulder Pain", "Dizziness", "Nausea", "Fatigue", "Cold Sweats"];

export default function SymptomChecker() {
  const [selected, setSelected] = useState([]);
  const [isTriggering, setIsTriggering] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (selected.length >= 3 && !isTriggering) {
      setIsTriggering(true);
      localStorage.setItem('lastSymptoms', JSON.stringify(selected));

      const triggerSOS = async () => {
        // 1. CAPTURE REAL-TIME GPS
        navigator.geolocation.getCurrentPosition(async (pos) => {
          const { latitude, longitude } = pos.coords;
          console.log("GPS Captured:", latitude, longitude);

          try {
            // 2. SEND TO BACKEND
            await axios.post('http://localhost:5000/api/auth/trigger-emergency', {
              user_id: user.id,
              symptoms: selected,
              lat: latitude,
              lng: longitude
            });
            setTimeout(() => navigate('/emergency'), 1500);
          } catch (err) {
            console.error("SOS Log Failed");
            navigate('/emergency');
          }
        }, (err) => {
            // Fallback if user denies GPS
            console.warn("GPS Denied. Logging SOS without coordinates.");
            axios.post('http://localhost:5000/api/auth/trigger-emergency', { user_id: user.id, symptoms: selected });
            navigate('/emergency');
        });
      };
      triggerSOS();
    }
  }, [selected]);

  return (
    <div className="min-h-screen bg-[#020617] p-8 flex flex-col items-center">
      <div className="w-full max-w-3xl bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-400 mb-8 font-bold hover:text-slate-900 transition-all"><ArrowLeft size={20}/> Back</button>
        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8">Symptom Diagnostic</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {symptomsList.map(s => (
            <button key={s} onClick={() => setSelected(prev => prev.includes(s) ? prev.filter(x => x!==s) : [...prev, s])} disabled={isTriggering} className={`flex justify-between items-center p-6 rounded-3xl border-2 transition-all font-bold ${selected.includes(s) ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-600'}`}>
              {s} {selected.includes(s) && <Check size={18} className="text-rose-500"/>}
            </button>
          ))}
        </div>
        <div className={`p-8 rounded-[2rem] text-center transition-all ${selected.length >= 3 ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-900 text-slate-400'}`}>
          {selected.length >= 3 ? "CRITICAL: UPLINKING GPS & TRIGGERING SOS..." : `${selected.length} / 3 Symptoms Selected`}
        </div>
      </div>
    </div>
  );
}