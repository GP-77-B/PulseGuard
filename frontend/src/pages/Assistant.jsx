import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot, Sparkles, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Assistant() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Biometric link established. I am PulseGuard AI. Describe your symptoms for a neural analysis." }
  ]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/auth/ai-advice', { symptoms: input });
      setMessages(prev => [...prev, { role: 'ai', content: res.data.advice }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Neural Link Error. Ensure Groq API Key is active in backend." }]);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#020617] p-4 lg:p-10 flex flex-col items-center">
      <div className="max-w-4xl w-full h-[85vh] glass rounded-[3rem] flex flex-col overflow-hidden shadow-2xl border border-white/5 relative">
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-md">
          <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-white transition-all"><ArrowLeft/></button>
          <div className="text-center">
            <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">PulseGuard AI</h2>
            <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest animate-pulse">Neural Engine Active</p>
          </div>
          <Sparkles className="text-rose-500" />
        </div>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-6 rounded-[2.2rem] ${
                msg.role === 'user' 
                ? 'bg-rose-600 text-white rounded-tr-none shadow-xl shadow-rose-900/20' 
                : 'bg-white/5 text-slate-200 rounded-tl-none border border-white/10'
              }`}>
                <p className="text-sm font-medium leading-relaxed whitespace-pre-line italic">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start animate-pulse">
                <div className="bg-white/5 p-6 rounded-[2rem] rounded-tl-none text-rose-500 font-black text-xs uppercase tracking-widest">Processing_Data...</div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="p-8 bg-slate-900/50 border-t border-white/5">
          <div className="relative">
            <input 
                className="w-full bg-slate-800 border border-white/10 p-6 pr-20 rounded-3xl text-white outline-none focus:ring-1 focus:ring-rose-500 transition-all shadow-inner"
                placeholder="Ex: I feel a sharp pain behind my left shoulder..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="absolute right-3 top-3 bg-rose-600 hover:bg-rose-500 p-4 rounded-2xl text-white shadow-lg transition-all active:scale-90">
                <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}