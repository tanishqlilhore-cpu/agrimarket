import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, Library, BarChart3, TrendingUp, GraduationCap, 
  MapPin, Clock, CheckCircle2, ChevronRight, LayoutDashboard,
  Highlighter, BookOpen, ArrowUpRight, School, Globe, Zap, Sparkles
} from "lucide-react";

function Dashboard({ user, downloads, notes }) {
  const isContributor = user?.role === "farmer" || user?.role === "contributor"; // Adapter for previous role
  
  // Contributor Specific logic
  const myUploads = notes.filter(p => p.sellerId === user?.id);
  
  // Student Specific logic
  const myLibrary = downloads;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const subjects = [...new Set(notes.map(n => n.category))];

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-6 sm:px-10 flex justify-center overflow-x-hidden">
      <div className="max-w-7xl w-full">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16"
        >
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-3">
              <div className="bg-indigo-500/10 p-3 rounded-2xl border border-indigo-500/20 shadow-lg">
                <LayoutDashboard className="text-indigo-400" size={28} />
              </div>
              <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase whitespace-nowrap">
                Study <span className="text-indigo-400">PORTAL</span>
              </h2>
            </div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] flex items-center justify-center md:justify-start gap-2 italic">
              <span className="text-white/40">STUDENT ID:</span> {user?.id || "S-24BKT-098"} // 
              <span className="text-white/40">NODE:</span> {user?.role.toUpperCase() || "VISITOR"}
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-900/40 backdrop-blur-md p-2 rounded-[2rem] border border-white/5 shadow-2xl">
            <div className="px-6 py-4 border-r border-white/5">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">Scholar Status</p>
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                 <span className="text-lg font-black text-white italic tracking-tighter">VERIFIED</span>
              </div>
            </div>
            <div className="px-6 py-4">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">Global Node</p>
              <div className="flex items-center gap-2">
                 <Globe size={16} className="text-indigo-400" />
                 <span className="text-lg font-black text-white italic tracking-tighter uppercase">ACADEMIC</span>
              </div>
            </div>
          </div>
        </motion.div>

        {!user ? (
          <div className="text-center py-40 bg-slate-900/20 rounded-[4rem] border border-white/5 border-dashed">
             <Library size={64} className="text-slate-800 mx-auto mb-6" />
             <h3 className="text-3xl font-black text-white uppercase italic mb-2 tracking-tighter">Portal Access Required</h3>
             <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Login to access your shared notes and saved library.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-4 gap-10">
            
            {/* Academic Stats Sidebar */}
            <div className="lg:col-span-1 space-y-8">
               <motion.div 
                 variants={itemVariants}
                 className="glass-card p-8 rounded-[3rem] border-indigo-500/10 bg-indigo-500/5 shadow-2xl relative overflow-hidden group"
               >
                  <div className="absolute -right-4 -top-4 bg-indigo-500 p-12 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity" />
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-indigo-500 p-3 rounded-2xl shadow-lg shadow-indigo-900/40">
                      <GraduationCap className="text-white" size={24} />
                    </div>
                    <ArrowUpRight className="text-indigo-400" size={20} />
                  </div>
                  <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em] mb-2">{isContributor ? "Total Impacts" : "Notes Library"}</p>
                  <h3 className="text-4xl font-black text-white italic tracking-widest uppercase italic">{isContributor ? myUploads.length * 12 : downloads.length} <span className="text-xs font-normal text-slate-400 tracking-normal">units</span></h3>
                  <div className="mt-4 flex items-center gap-2 text-indigo-400">
                    <TrendingUp size={16} />
                    <span className="text-[9px] font-black uppercase tracking-widest">+8.4% STUDY RETENTION</span>
                  </div>
               </motion.div>

               <motion.div variants={itemVariants} className="glass-card p-8 rounded-[3rem] border-white/5 space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">Knowledge Map</h4>
                    <span className="text-[9px] font-bold text-indigo-400 uppercase italic tracking-tighter">Distribution</span>
                  </div>
                  
                  <div className="space-y-4">
                    {subjects.slice(0, 4).map((sub, i) => (
                      <div key={sub} className="space-y-2">
                        <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-slate-500">
                          <span>{sub}</span>
                          <span>{85 - (i * 15)}%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-indigo-500" style={{ width: `${85 - (i * 15)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
               </motion.div>

               <motion.div variants={itemVariants} className="bg-slate-950/40 rounded-[2.5rem] p-8 border border-white/5 relative group">
                  <p className="text-slate-600 text-[9px] font-black leading-relaxed italic uppercase leading-loose relative z-10">
                    "NODE_HASH: 24BKT-098. YOUR KNOWLEDGE IMPACT SCORE IS CURRENTLY IN THE TOP 2% OF GLOBAL CONTRIBUTORS. CONTINUE ANALYZING TO GROW."
                  </p>
                  <Zap className="absolute bottom-4 right-4 text-slate-800 group-hover:text-indigo-900 transition-colors" size={24} />
               </motion.div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3 space-y-12">
              
              {/* Contributor Section */}
              {isContributor && (
                <section>
                  <div className="flex items-center justify-between mb-8 px-4">
                    <div className="flex items-center gap-3">
                       <Highlighter className="text-indigo-400" size={24} />
                       <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">Shared <span className="text-indigo-400">RESOURCES</span></h3>
                    </div>
                    <span className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase">{myUploads.length} PUBLISHED</span>
                  </div>

                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    {myUploads.map(p => (
                      <motion.div key={p.id} variants={itemVariants} className="relative group glass-card p-4 rounded-[2.5rem] border-white/5 hover:border-indigo-500/50 transition-all flex items-center gap-6 shadow-xl overflow-hidden">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-slate-900 shrink-0">
                           <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <div className="flex justify-between items-start mb-1">
                             <h4 className="text-lg font-extrabold text-white uppercase italic tracking-tighter truncate">{p.name}</h4>
                             <span className="bg-indigo-500/10 text-indigo-400 text-[8px] px-2 py-0.5 rounded-full border border-indigo-500/20 font-black tracking-widest italic uppercase shrink-0">{p.category}</span>
                           </div>
                           <p className="text-indigo-400/60 font-black text-[8px] italic tracking-widest mt-1 uppercase flex items-center gap-1.5 line-clamp-1">
                             <Sparkles size={10} /> AI_SUMMARY_GENERATED
                           </p>
                           <div className="mt-4 flex items-center gap-4 border-t border-white/5 pt-3">
                              <div className="flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase tracking-widest"><Clock size={10} /> 2h AGO</div>
                              <div className="flex items-center gap-1 text-[8px] font-black text-indigo-400 uppercase tracking-widest"><Globe size={10} /> 124 ACCESSES</div>
                           </div>
                        </div>
                        <div className="absolute right-0 top-0 bottom-0 w-1 bg-indigo-500 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                      </motion.div>
                    ))}
                    
                    {myUploads.length === 0 && (
                      <div className="col-span-2 text-center py-20 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/5">
                         <BookOpen size={48} className="text-slate-800 mx-auto mb-4" />
                         <p className="text-slate-700 uppercase font-black text-[10px] tracking-[0.2em]">No shared study guides yet.</p>
                      </div>
                    )}
                  </motion.div>
                </section>
              )}

              {/* Saved Library Section */}
              <section>
                <div className="flex items-center justify-between mb-8 px-4">
                  <div className="flex items-center gap-3">
                     <Library className="text-indigo-400" size={24} />
                     <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">My Study <span className="text-indigo-400">LIBRARY</span></h3>
                  </div>
                  <span className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase">{myLibrary.length} SAVED</span>
                </div>

                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-6"
                >
                  {myLibrary.map(note => (
                    <motion.div key={note.id} variants={itemVariants} className="group glass-card overflow-hidden rounded-[2.5rem] border-white/5 hover:border-indigo-500/30 transition-all shadow-xl">
                      <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center bg-slate-900/20 relative">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shadow-inner shrink-0 scale-90 group-hover:scale-100 transition-transform">
                           <FileText size={28} className="text-indigo-400" />
                        </div>
                        
                        <div className="flex-1 text-center md:text-left space-y-1 min-w-0">
                           <h4 className="text-xl font-black text-white italic tracking-tight uppercase truncate">{note.name}</h4>
                           <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest italic">{new Date(note.downloadDate).toLocaleDateString()} // INDEXED BKT0098</p>
                        </div>

                        <div className="flex items-center gap-6 shrink-0">
                          <div className="text-center md:text-right">
                             <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Subject</p>
                             <span className="text-xs font-black text-white italic tracking-widest uppercase italic">{note.category}</span>
                          </div>
                          <div className="text-center md:text-right px-6 border-l border-white/10 hidden sm:block">
                             <p className="text-[9px] font-black text-indigo-400/50 uppercase tracking-[0.2em] mb-1">Study Status</p>
                             <span className="text-xs font-black text-indigo-400 italic tracking-tighter uppercase italic">OFFLINE SYNCED</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-indigo-600/10 text-indigo-400 px-6 py-2.5 rounded-2xl font-black text-[9px] uppercase tracking-widest shadow-xl border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all shrink-0">
                           <CheckCircle2 size={16} />
                           ACCESSED
                        </div>
                        
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                      </div>
                    </motion.div>
                  ))}

                  {myLibrary.length === 0 && (
                    <div className="text-center py-32 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/5">
                       <School size={48} className="text-slate-800 mx-auto mb-4" />
                       <p className="text-slate-700 uppercase font-black text-[10px] tracking-[0.2em]">Your academic library is empty.</p>
                    </div>
                  )}
                </motion.div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
