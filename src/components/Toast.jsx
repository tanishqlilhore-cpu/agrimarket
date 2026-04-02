import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X } from "lucide-react";

function Toast({ message, isVisible, setIsVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-4 bg-slate-900 border border-emerald-500/50 p-4 pl-6 rounded-3xl shadow-2xl glass-card backdrop-blur-xl min-w-[320px]"
        >
          <div className="bg-emerald-500/20 p-2 rounded-xl">
            <CheckCircle className="text-emerald-400" size={24} />
          </div>
          
          <div className="flex-1 pr-6">
            <p className="text-sm font-black text-white italic tracking-tighter uppercase mb-0.5 line-clamp-1">{message}</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Successfully added to bag // BKT0098</p>
          </div>

          <button 
            onClick={() => setIsVisible(false)}
            className="p-2 hover:bg-white/5 rounded-full text-slate-500"
          >
            <X size={18} />
          </button>

          {/* Progress Bar */}
          <motion.div 
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 3, ease: "linear" }}
            className="absolute bottom-0 left-6 right-6 h-[2px] bg-emerald-500 origin-left"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Toast;
