import { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, ShieldCheck, Mail, Lock, User, GraduationCap } from "lucide-react";

function Login({ setUser }) {
  const [role, setRole] = useState("student");

  const handleLogin = () => {
    setUser({
      id: `STU-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      name: "Tanishq Lilhore",
      role: role
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen premium-gradient px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-10 rounded-[2.5rem] w-full max-w-md relative z-10 border-white/10 shadow-indigo-950/20"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-indigo-500/10 p-4 rounded-3xl mb-4 border border-indigo-500/20 shadow-lg">
            <LogIn className="text-indigo-400" size={32} />
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-widest uppercase italic leading-none">Note<span className="text-indigo-400 font-black">SPACE</span></h2>
          <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] mt-3 italic mb-4">Academic Portal Access // #24BKT0098</p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-4 mb-8 bg-slate-950/50 p-1.5 rounded-[1.5rem] border border-white/5 shadow-inner">
          <button
            onClick={() => setRole("student")}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300 font-black uppercase tracking-widest text-[9px] italic ${
              role === "student" ? "bg-indigo-600 text-white shadow-xl" : "text-slate-500 hover:text-white"
            }`}
          >
            <User size={16} />
            Student
          </button>
          <button
            onClick={() => setRole("contributor")}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300 font-black uppercase tracking-widest text-[9px] italic ${
              role === "contributor" ? "bg-indigo-600 text-white shadow-xl" : "text-slate-500 hover:text-white"
            }`}
          >
            <GraduationCap size={16} />
            Contributor
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[9px] uppercase font-black tracking-[0.3em] text-slate-500 ml-4 italic">Academic Index (Email)</label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="email" 
                placeholder="developer@note.space"
                className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-4.5 pl-14 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold italic"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[9px] uppercase font-black tracking-[0.3em] text-slate-500 ml-4 italic">Secret Hash (Password)</label>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-4.5 pl-14 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold italic"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "#4f46e5" }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] italic shadow-2xl shadow-indigo-900/40 mt-10 border border-indigo-400/20 flex items-center justify-center gap-3 transition-all"
          >
            Connect Node
            <ShieldCheck size={20} />
          </motion.button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[9px] font-black tracking-[0.3em] leading-loose uppercase italic">
            SECURED BY ACADEMIC SYNC PROTOCOL<br />
            TANISHQ LILHORE // 24BKT0098
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;