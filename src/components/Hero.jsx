import { motion } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap, Search, FileText } from "lucide-react";

function Hero({ setPage, globalNodes }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden premium-gradient pt-20">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-20 right-[15%] w-96 h-96 bg-azure-500/10 rounded-full blur-3xl" 
        />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div className="text-center lg:text-left space-y-8">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-semibold tracking-wide"
          >
            <GraduationCap size={16} />
            <span>ACADEMIC NOTES & STUDY GUIDES</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-extrabold leading-tight text-white uppercase italic tracking-tighter"
          >
            Share Knowledge <br />
            <span className="text-indigo-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">Empower Students</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg lg:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
          >
            Access a vast library of student-contributed notes, summaries, and exam guides. 
            Download resources or share your own to help the community grow.
          </motion.p>

          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(99,102,241,0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage("library")}
              className="group bg-indigo-500 text-white px-10 py-4 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all duration-300 shadow-xl shadow-indigo-900/40"
            >
              Browse Library
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage("upload")}
              className="px-8 py-4 rounded-2xl border border-white/10 font-bold text-lg text-white hover:border-indigo-500/50 transition-all flex items-center gap-3"
            >
              <FileText size={20} />
              Share Notes
            </motion.button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center lg:justify-start gap-8 pt-8 text-slate-500"
          >
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-2xl font-bold text-white uppercase italic">10k+</span>
              <span className="text-xs font-black uppercase tracking-widest mt-1">Study Guides</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-2xl font-bold text-white uppercase italic">500+</span>
              <span className="text-xs font-black uppercase tracking-widest mt-1">Contributors</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-2xl font-bold text-white uppercase italic">100%</span>
              <span className="text-xs font-black uppercase tracking-widest mt-1">Free Access</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden glass-card p-4">
            <motion.img
              src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=600"
              className="w-full rounded-2xl shadow-2xl grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              alt="Studying Student"
            />
          </div>
          
          {/* Floating Academic elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-10 -right-10 bg-indigo-500/20 backdrop-blur-xl border border-indigo-500/30 p-6 rounded-3xl z-20 flex items-center gap-4 shadow-2xl shadow-indigo-900/40"
          >
            <div className="bg-indigo-500 p-3 rounded-xl shadow-lg">
              <BookOpen className="text-white" size={24} />
            </div>
            <div>
              <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Library Node</p>
              <p className="text-xl font-black text-white italic tracking-widest">ACTIVE</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-10 -left-10 bg-slate-800/80 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem] z-20 shadow-2xl max-w-[220px]"
          >
            <div className="flex -space-x-3 mb-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-xs font-bold shadow-lg">
                  {i === 3 ? "98+" : "👤"}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-loose">Joined by 98,000+ verified students this semester.</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Live Study Ticker */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-full max-w-xl px-6"
      >
        <div className="glass-card bg-indigo-500/5 border-indigo-500/10 rounded-2xl py-3 px-6 flex items-center justify-between shadow-2xl relative overflow-hidden group">
          <div className="flex items-center gap-4">
             <div className="relative">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-75" />
                <div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
             </div>
             <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] italic">Active Study Nodes</p>
          </div>
          <motion.div 
            key={globalNodes}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white font-black text-xl italic tracking-widest"
          >
            {globalNodes.toLocaleString()}
          </motion.div>
          
          <div className="hidden md:flex items-center gap-3 border-l border-white/5 pl-6">
             <div className="text-right">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Master Key</p>
                <p className="text-[9px] font-black text-indigo-400 uppercase tracking-tighter italic">24BKT0098</p>
             </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>
      </motion.div>

      {/* Tanishq Lilhore - Branding Floating Tag */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
      >
        <span className="text-[9px] font-black tracking-[0.3em] text-slate-500 uppercase">Designed by</span>
        <span className="text-[10px] font-black text-indigo-400/80 tracking-widest uppercase italic">Tanishq Lilhore // #24BKT0098</span>
      </motion.div>
    </div>
  );
}

export default Hero;