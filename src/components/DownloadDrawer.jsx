import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Library, ArrowRight, ShieldCheck, FileText, Download } from "lucide-react";

function DownloadDrawer({ downloads, isOpen, setIsOpen, removeNote }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[90]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-slate-900 border-l border-white/5 z-[100] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex items-center justify-between bg-slate-900/50 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-500/10 p-3 rounded-2xl border border-indigo-500/20 shadow-lg">
                  <Library className="text-indigo-400" size={24} />
                </div>
                <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">Study <span className="text-indigo-400">BAG</span></h2>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-3 hover:bg-white/5 rounded-2xl transition-colors text-slate-500 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Downloads List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
              {downloads.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center space-y-6 opacity-30 text-center">
                  <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center border-2 border-dashed border-slate-700 shadow-inner">
                    <FileText size={48} />
                  </div>
                  <div>
                    <p className="text-xl font-black text-white italic tracking-tighter uppercase">LIBRARY IS EMPTY</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-2 italic">ID: #BKT0098 // TANISHQ LILHORE</p>
                  </div>
                </div>
              ) : (
                downloads.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${index}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative flex gap-6 p-5 rounded-[2.5rem] bg-indigo-500/5 border border-white/5 hover:border-indigo-500/20 transition-all shadow-xl"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl border border-white/5 bg-slate-950">
                      <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                    </div>

                    <div className="flex-1 flex flex-col py-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-extrabold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight italic line-clamp-1 leading-tight">{item.name}</h4>
                        <button 
                          onClick={() => removeNote(item.id)}
                          className="text-slate-600 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-2">
                         <span className="text-indigo-400 font-black text-xs uppercase tracking-widest italic">{item.category}</span>
                      </div>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                         <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest italic">INDEXED: {new Date(item.downloadDate).toLocaleDateString()}</span>
                         <div className="text-indigo-400">
                           <Download size={14} />
                         </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {downloads.length > 0 && (
              <div className="p-10 border-t border-white/10 bg-slate-900/60 backdrop-blur-3xl rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                <div className="space-y-6 mb-8">
                   <div className="flex justify-between items-end px-2">
                      <div>
                         <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Knowledge Units</p>
                         <p className="text-[10px] text-indigo-400/50 font-bold italic tracking-widest uppercase italic">Verified Access // BKT0098</p>
                      </div>
                      <div className="text-right">
                        <span className="text-5xl font-black text-white italic tracking-tighter italic">{downloads.length} <span className="text-xs font-medium text-slate-500 tracking-normal">DOCS</span></span>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-950/40 p-4 rounded-3xl border border-white/5 flex items-center gap-3 shadow-inner">
                    <ShieldCheck className="text-indigo-400" size={20} />
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-tight italic">Verified<br/>RESOURCES</span>
                  </div>
                  <div className="bg-slate-950/40 p-4 rounded-3xl border border-white/5 flex items-center gap-3 shadow-inner">
                    <FileText className="text-indigo-400" size={20} />
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-tight italic">Offline<br/>SYNCED</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(99,102,241,0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-lg uppercase tracking-[0.3em] italic flex items-center justify-center gap-4 shadow-2xl shadow-indigo-900/50 border border-indigo-400/20 transition-all font-black"
                >
                  Confirm library sync
                  <ArrowRight size={24} />
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default DownloadDrawer;
