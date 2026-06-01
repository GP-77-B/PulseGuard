import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, HeartPulse, Stethoscope } from 'lucide-react';

export default function Info() {
  const navigate = useNavigate();
  const symptoms = JSON.parse(localStorage.getItem('lastSymptoms') || '[]');

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 flex flex-col items-center">
      <div className="max-w-3xl w-full bg-white rounded-[3rem] p-12 shadow-xl border border-slate-100">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-400 mb-8 hover:text-slate-900 font-bold"><ArrowLeft size={20}/> Back</button>
        
        <h1 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">Health Analysis</h1>
        
        {/* Dynamic Symptom Result */}
        <div className="bg-rose-50 p-8 rounded-[2rem] border border-rose-100 mb-10">
            <h3 className="text-rose-600 font-black text-xl mb-4 flex items-center gap-2"><AlertCircle/> YOUR RECENT SYMPTOMS</h3>
            {symptoms.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {symptoms.map(s => <span key={s} className="bg-white px-4 py-2 rounded-full text-rose-600 font-bold shadow-sm">{s}</span>)}
                </div>
            ) : (
                <p className="text-rose-400 font-medium italic">No recent symptoms logged.</p>
            )}
            <div className="mt-6 p-4 bg-white/50 rounded-2xl border border-rose-200">
                <p className="text-rose-800 font-bold">Risk Level: {symptoms.length >= 3 ? "HIGH - SEEK HELP" : "MONITORING"}</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-900 rounded-3xl text-white">
                <HeartPulse className="text-rose-500 mb-4" />
                <h4 className="font-bold text-xl mb-2">Wait for Help</h4>
                <p className="text-slate-400 text-sm">Sit down, loosen tight clothing, and breathe slowly until help arrives.</p>
            </div>
            <div className="p-6 bg-blue-600 rounded-3xl text-white">
                <Stethoscope className="text-white mb-4" />
                <h4 className="font-bold text-xl mb-2">Medical Tip</h4>
                <p className="text-blue-100 text-sm">Don't ignore chest pain. 30% of heart attacks go unnoticed due to vague symptoms.</p>
            </div>
        </div>
      </div>
    </div>
  );
}