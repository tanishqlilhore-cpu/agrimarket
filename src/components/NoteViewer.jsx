import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, Download, Share2, Sparkles, AlertCircle, FileText, Bookmark } from "lucide-react";

function NoteViewer({ note, isOpen, onClose, onDownload }) {
  if (!note) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[200]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 z-[210] flex flex-col md:flex-row glass-card rounded-[3rem] overflow-hidden border-white/10 shadow-[0_0_100px_rgba(99,102,241,0.2)]"
          >
            {/* Sidebar / Info */}
            <div className="w-full md:w-[350px] bg-slate-900/50 border-r border-white/5 p-8 flex flex-col pt-12">
              <div className="mb-6">
                <div className="bg-indigo-500/20 p-3 rounded-2xl w-fit mb-4 border border-indigo-500/30">
                  <BookOpen className="text-indigo-400" size={28} />
                </div>
                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-tight">{note.name}</h2>
                <div className="flex items-center gap-2 mt-4">
                  <span className="bg-indigo-500/10 text-indigo-400 text-[10px] px-3 py-1 rounded-full border border-indigo-500/20 font-black tracking-widest italic uppercase">
                    {note.category}
                  </span>
                </div>
              </div>

              <div className="space-y-6 flex-1">
                <div className="bg-slate-800/40 p-5 rounded-3xl border border-white/5">
                   <div className="flex items-center gap-3 text-indigo-400 mb-3">
                     <Sparkles size={18} />
                     <span className="text-[10px] font-black uppercase tracking-widest italic">AI Summary</span>
                   </div>
                   <p className="text-[11px] text-slate-400 leading-relaxed font-medium italic">
                     "This resource covers the core proof-of-work principles, focusing on mathematical foundations and algorithmic efficiency. High-retention potential for upcoming mid-terms."
                   </p>
                </div>

                <div className="flex items-center justify-between px-2">
                   <div className="text-center">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Impact</p>
                     <p className="text-lg font-black text-white italic">4.9/5</p>
                   </div>
                   <div className="w-[1px] h-8 bg-white/5" />
                   <div className="text-center">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Downloads</p>
                     <p className="text-lg font-black text-white italic">1.2k</p>
                   </div>
                   <div className="w-[1px] h-8 bg-white/5" />
                   <div className="text-center">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Pages</p>
                     <p className="text-lg font-black text-white italic">24</p>
                   </div>
                </div>
              </div>

              <div className="space-y-3 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#4f46e5" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onDownload(note)}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-indigo-900/40 transition-all"
                >
                  <Download size={18} />
                  Save to Library
                </motion.button>
                <div className="flex gap-3">
                  <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                    <Share2 size={16} /> Share
                  </button>
                  <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                    <Bookmark size={16} /> Bookmark
                  </button>
                </div>
              </div>
            </div>

            {/* Content Reader Preview */}
            <div className="flex-1 bg-slate-950/20 relative flex flex-col">
              <div className="absolute top-8 right-8 z-20">
                <button 
                  onClick={onClose}
                  className="p-3 bg-slate-900/80 backdrop-blur-md rounded-full text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 transition-all shadow-2xl"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                <div className="max-w-3xl mx-auto space-y-12 py-10 opacity-80">
                  <div className="space-y-6">
                    <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase">{note.name}</h1>
                    <div className="flex items-center gap-4 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                       <span>Contributor: {note.sellerId.toUpperCase()}</span>
                       <span className="w-1 h-1 rounded-full bg-slate-700" />
                       <span>Published: Dec 2025</span>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <section className="space-y-4">
                       <h3 className="text-xl font-black text-indigo-400 uppercase italic tracking-widest">01. Theoretical Foundation</h3>
                       <p className="text-slate-400 text-lg leading-loose font-medium italic">
                         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapiens autem vitia non habitu sed casu metitur. Quid enim me prohiberet Epicureum esse, si probarem, quae ille diceret? Duo Reges: constructio interrete. Quis enim redargueret?
                       </p>
                    </section>

                    <div className="bg-indigo-500/5 border border-indigo-500/10 p-8 rounded-[2rem] relative overflow-hidden group">
                       <div className="absolute -right-4 -top-4 bg-indigo-500/20 p-8 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
                       <h4 className="flex items-center gap-3 text-indigo-400 font-black uppercase tracking-widest text-xs mb-4 italic">
                         <AlertCircle size={18} /> Smart Insight
                       </h4>
                       <p className="text-indigo-100/60 font-medium leading-relaxed italic text-sm relative z-10">
                         Core Theorem: All academic nodes must sync with the 24BKT0098 protocol to ensure high-fidelity knowledge retention across the student network.
                       </p>
                    </div>

                    <section className="space-y-4">
                       <h3 className="text-xl font-black text-indigo-400 uppercase italic tracking-widest">02. Methodological Approach</h3>
                       <p className="text-slate-400 text-lg leading-loose font-medium italic leading-relaxed">
                         Nam quibus rebus efficiuntur voluptates, eae non sunt in potestate sapientis. Primum cur ista res digna odio est, nisi quod est mentiri? Quid igitur? Nonne videmus quanta perturbatio rerum omnium consequatur? Beatus sibi videtur esse moriens.
                       </p>
                       <div className="grid grid-cols-2 gap-6 mt-8">
                          <img src={note.image} className="aspect-video object-cover rounded-[2rem] border border-white/5 shadow-2xl opacity-50 grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" />
                          <div className="bg-slate-900 rounded-[2rem] p-6 flex flex-col justify-center items-center text-center space-y-4 border border-white/5">
                             <FileText size={32} className="text-slate-700" />
                             <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Auxiliary Data Node #STU-98</p>
                          </div>
                       </div>
                    </section>
                  </div>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
                 <motion.div 
                   initial={{ scaleX: 0 }}
                   animate={{ scaleX: 0.6 }}
                   className="h-full bg-indigo-500 origin-left shadow-[0_0_20px_rgba(99,102,241,0.5)]"
                 />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default NoteViewer;
