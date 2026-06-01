import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, Phone, LogOut, ShieldCheck, Heart, 
  Clock, Info, Bot, Zap, ChevronRight, AlertCircle, FileText, Camera, User
} from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "Commander" });
  
  // REAL-TIME DATA LINK
  const lastBpm = localStorage.getItem('lastBpm') || null;
  const lastStress = localStorage.getItem('lastStress') || "Stable";

  // Chart Data for the Trend Graph
  const data = [
    { bpm: 72 }, { bpm: 75 }, { bpm: 68 }, { bpm: 80 }, { bpm: parseInt(lastBpm) || 72 }
  ];

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (!loggedInUser) navigate('/login');
    else setUser(JSON.parse(loggedInUser));
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#020617] flex font-sans antialiased text-slate-100 overflow-hidden">
      
      {/* --- FUTURISTIC SIDEBAR --- */}
      <aside className="w-72 bg-slate-900/40 backdrop-blur-xl border-r border-white/5 p-8 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-rose-600 p-2.5 rounded-2xl shadow-[0_0_20px_rgba(225,29,72,0.4)]">
            <Heart className="text-white fill-white" size={20} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic font-header">PulseGuard</span>
        </div>
        
        <nav className="space-y-2 flex-1">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-4 w-full p-4 bg-rose-600/10 text-rose-500 rounded-2xl font-bold border border-rose-500/20">
            <Activity size={18}/> Dashboard
          </button>
          <button onClick={() => navigate('/contacts')} className="flex items-center gap-4 w-full p-4 text-slate-500 hover:bg-white/5 rounded-2xl transition-all group">
            <Phone size={18} className="group-hover:text-rose-400"/> Responders
          </button>
          <button onClick={() => navigate('/history')} className="flex items-center gap-4 w-full p-4 text-slate-500 hover:bg-white/5 rounded-2xl transition-all group">
            <Clock size={18} className="group-hover:text-rose-400"/> SOS Logs
          </button>
          <button onClick={() => navigate('/assistant')} className="flex items-center gap-4 w-full p-4 text-slate-500 hover:bg-white/5 rounded-2xl transition-all group">
            <Bot size={18} className="group-hover:text-rose-400"/> PulseAI
          </button>
          <button onClick={() => navigate('/report')} className="flex items-center gap-4 w-full p-4 text-slate-500 hover:bg-white/5 rounded-2xl transition-all group">
            <FileText size={18} className="group-hover:text-rose-400"/> Medical Report
          </button>
          <button onClick={() => navigate('/info')} className="flex items-center gap-4 w-full p-4 text-slate-500 hover:bg-white/5 rounded-2xl transition-all group">
            <Info size={18} className="group-hover:text-rose-400"/> Awareness
          </button>
        </nav>

        <button onClick={() => {localStorage.clear(); navigate('/login');}} className="p-4 bg-slate-800/40 hover:bg-rose-600/20 text-[10px] font-black rounded-xl transition-all flex items-center justify-center gap-3 tracking-[0.2em] border border-white/5 uppercase italic">
          <LogOut size={14}/> System_Exit
        </button>
      </aside>

      {/* --- MAIN INTERFACE --- */}
      <main className="flex-1 p-10 overflow-y-auto bg-grid relative">
        {/* Animated Background Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <header className="flex justify-between items-start mb-12 relative z-10">
          <div>
            <h2 className="text-4xl font-black tracking-tighter uppercase italic font-header text-white">Command_Terminal</h2>
            <p className="text-slate-500 font-medium mt-1 text-xs tracking-[0.3em] uppercase">Operator: {user.name} // <span className="text-emerald-500 animate-pulse font-black">Link_Active</span></p>
          </div>
          
          <div className="flex gap-4">
              <button onClick={() => navigate('/report')} className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-all text-slate-400 shadow-xl">
                <FileText size={24} />
              </button>
              <button onClick={() => navigate('/emergency')} className="bg-rose-600 text-white px-10 py-5 rounded-[1.5rem] font-black shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:bg-rose-500 transition-all active:scale-95 flex items-center gap-3 uppercase italic tracking-tighter">
                <AlertCircle size={22} className="animate-bounce" /> Trigger SOS
              </button>
          </div>
        </header>

        {/* --- MAIN DATA GRID --- */}
        {!lastBpm ? (
            /* INITIAL STATE: PENDING LINK */
            <div className="glass p-20 rounded-[3rem] border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl relative z-10">
                <div className="bg-white/5 p-8 rounded-full mb-8 border border-white/5 animate-pulse">
                    <Camera size={64} className="text-rose-500" />
                </div>
                <h3 className="text-3xl font-black text-white uppercase italic mb-4 tracking-tighter">Neural Link Pending</h3>
                <p className="text-slate-500 max-w-md font-medium mb-10 leading-relaxed text-sm">Synchronize your biometric profile using the AI Neural Scanner to unlock real-time heart monitoring and risk probability analytics.</p>
                <button onClick={() => navigate('/scan')} className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black hover:bg-rose-500 hover:text-white transition-all shadow-2xl uppercase tracking-widest text-sm">Initialize AI Scan</button>
            </div>
        ) : (
            /* ACTIVE STATE: DATA DISPLAY */
            <div className="space-y-8 relative z-10 animate-in fade-in duration-700">
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Live Vitals Card */}
                    <div className={`lg:col-span-2 glass p-10 rounded-[3rem] border border-white/5 ${parseInt(lastBpm) > 85 ? 'alert-glow' : ''}`}>
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-black text-white uppercase italic tracking-widest">Neural Health Feed</h3>
                            <span className="bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter border border-emerald-500/20">Stable_Sync</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="bg-black/40 rounded-[2.5rem] p-10 flex flex-col items-center justify-center border border-white/5 shadow-inner">
                                <Heart className="text-rose-500 animate-pulse mb-6" size={48} />
                                <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em]">Last Scan BPM</p>
                                <h4 className="text-8xl font-black text-white mt-2 tracking-tighter italic">{lastBpm}</h4>
                            </div>
                            <div className="bg-black/60 rounded-[2.5rem] p-6 border-2 border-slate-800 flex flex-col justify-center relative overflow-hidden">
                                <svg viewBox="0 0 200 100" className="w-full h-full stroke-emerald-500 fill-none" fill="none">
                                    <path d="M0,50 L20,50 L25,30 L30,70 L35,50 L60,50 L65,10 L70,90 L75,50 L100,50 L105,30 L110,70 L115,50 L140,50 L145,10 L150,90 L155,50 L180,50 L185,40 L190,60 L200,50" className="ecg-path" stroke="#10b981" strokeWidth="3" fill="none"/>
                                </svg>
                                <div className="mt-4 text-[10px] font-black text-emerald-500 uppercase tracking-widest text-center animate-pulse">Bio_Signal_Active</div>
                            </div>
                        </div>
                    </div>

                    {/* Risk Chart Card */}
                    <div className="glass p-10 rounded-[3rem] flex flex-col justify-between border border-white/5">
                        <div>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-8">Pulse_Trend_24H</p>
                            <div className="h-32 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={data}>
                                        <Line type="monotone" dataKey="bpm" stroke="#f43f5e" strokeWidth={4} dot={false} />
                                        <Tooltip contentStyle={{display: 'none'}} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="mt-6">
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Calculated Risk</p>
                            <div className="flex items-end gap-3">
                                <h5 className={`text-6xl font-black font-header ${parseInt(lastBpm) > 85 ? 'text-rose-500' : 'text-emerald-500'}`}>
                                    {parseInt(lastBpm) > 85 ? "64%" : "08%"}
                                </h5>
                                <Zap size={24} className={parseInt(lastBpm) > 85 ? 'text-rose-500 mb-2' : 'text-slate-700 mb-2'} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* --- BOTTOM ACTION TILES --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="glass p-10 rounded-[3rem] group cursor-pointer hover:bg-white/5 transition-all relative overflow-hidden border border-white/5" onClick={() => navigate('/scan')}>
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl group-hover:bg-rose-500/10"></div>
                <ShieldCheck size={32} className="text-rose-500 mb-6" />
                <h3 className="text-2xl font-black mb-2 font-header uppercase italic">AI Scanner</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Execute neural pixel analysis to detect cardiac stress markers via camera link.</p>
                <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                    Link_Sensors <ChevronRight size={14}/>
                </div>
            </div>

            <div className="glass p-10 rounded-[3rem] group cursor-pointer hover:bg-white/5 transition-all border border-white/5" onClick={() => navigate('/symptoms')}>
                <Zap size={32} className="text-blue-500 mb-6" />
                <h3 className="text-2xl font-black mb-2 font-header uppercase italic">Diagnostics</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Manual symptom assessment module for prioritized risk evaluation and alert triggering.</p>
                <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                    Launch_Module <ChevronRight size={14}/>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}