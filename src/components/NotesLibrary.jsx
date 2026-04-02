import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Library, Star, Filter, ArrowRight, Download, BookText, 
  Sparkles, Zap, Binary, Sigma, Atom, FlaskConical, TrendingUp, 
  History as HistoryIcon, Dna, Book
} from "lucide-react";

const SUBJECT_METADATA = {
  "All": { icon: Library, color: "indigo" },
  "Computer Science": { icon: Binary, color: "azure" },
  "Mathematics": { icon: Sigma, color: "indigo" },
  "Physics": { icon: Atom, color: "blue" },
  "Chemistry": { icon: FlaskConical, color: "emerald" },
  "Economics": { icon: TrendingUp, color: "amber" },
  "History": { icon: HistoryIcon, color: "orange" },
  "Biology": { icon: Dna, color: "rose" },
  "Literature": { icon: Book, color: "violet" }
};

function NotesLibrary({ notes, onDownload, onPreview }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(notes.map(p => p.category))];

  const filtered = notes.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-20 px-6 sm:px-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Advanced Header & Subject Explorer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                    <Library className="text-white" size={24} />
                 </div>
                 <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter">
                  Knowledge <span className="text-indigo-400 font-black">VAULT</span>
                </h2>
              </div>
              <p className="text-slate-500 font-black tracking-[0.3em] uppercase text-[10px] italic ml-1">
                Global Repository Index // Tanishq Lilhore // #24BKT0098
              </p>
            </div>

            <div className="w-full lg:w-96 relative group">
              <div className="absolute inset-0 bg-indigo-500/10 blur-xl group-focus-within:bg-indigo-500/20 transition-all" />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors z-10" size={22} />
              <input
                type="text"
                placeholder="Query subjects, topics, or IDs..."
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-900/80 border border-white/5 rounded-[1.5rem] py-5 pl-14 pr-6 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all backdrop-blur-xl relative z-0 italic font-bold"
              />
            </div>
          </div>

          {/* Iconic Subject Navigator */}
          <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
            {categories.map((cat, index) => {
              const meta = SUBJECT_METADATA[cat] || SUBJECT_METADATA["All"];
              const Icon = meta.icon;
              const isActive = activeCategory === cat;
              
              return (
                <motion.button
                  key={cat}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative flex flex-col items-center justify-center min-w-[120px] h-[140px] rounded-[2rem] border transition-all duration-500 group ${
                    isActive 
                    ? "bg-indigo-600/20 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]" 
                    : "bg-slate-900/40 border-white/5 hover:border-indigo-500/30 hover:bg-slate-900/60"
                  }`}
                >
                  <div className={`p-3 rounded-2xl mb-3 transition-all duration-500 ${
                    isActive ? "bg-indigo-500 text-white shadow-lg" : "bg-slate-800 text-slate-500 group-hover:text-indigo-400"
                  }`}>
                    <Icon size={24} />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest text-center px-2 italic transition-colors ${
                    isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                  }`}>
                    {cat}
                  </span>
                  
                  {isActive && (
                    <motion.div 
                      layoutId="activeGlow"
                      className="absolute inset-0 rounded-[2rem] bg-indigo-500/10 blur-md -z-10"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Enhanced Notes Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative flex flex-col glass-card rounded-[3rem] overflow-hidden hover:border-indigo-500/50 transition-all duration-500 p-4"
              >
                {/* Advanced Image Container */}
                <div className="relative h-72 rounded-[2.5rem] overflow-hidden mb-6 bg-slate-900 shadow-2xl flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20 z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-700" />
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 z-0" 
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.classList.add('bg-indigo-950/50');
                    }}
                  />
                  
                  {/* Status Overlay */}
                  <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                     <motion.button 
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => onPreview(item)}
                       className="w-full bg-white text-slate-950 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 italic"
                     >
                       <Zap size={16} className="fill-slate-950" /> Initiate Study Node
                     </motion.button>
                  </div>

                  <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
                    <span className="bg-slate-950/80 backdrop-blur-md text-indigo-400 text-[9px] uppercase font-black px-4 py-2 rounded-full border border-indigo-500/30 tracking-[0.2em] shadow-2xl">
                      {item.category}
                    </span>
                    <div className="bg-indigo-500/20 backdrop-blur-md text-white text-[8px] uppercase font-black px-3 py-1.5 rounded-full border border-white/10 tracking-widest flex items-center gap-2 shadow-2xl">
                      <Sparkles size={10} className="text-indigo-400" /> AI Synced
                    </div>
                  </div>
                  
                  <div className="absolute top-6 right-6 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-2xl z-20">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-black text-white italic">{item.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-3 pb-4 flex-1 flex flex-col">
                  <div className="mb-6">
                    <h3 className="text-2xl font-extrabold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tighter line-clamp-2 italic leading-tight mb-2">{item.name}</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest italic">Core Protocol #STU-98-V2</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <p className="text-slate-600 text-[8px] font-black uppercase tracking-[0.3em] mb-1 italic">Knowledge Access</p>
                      <span className="text-xs font-black text-indigo-400 italic tracking-tighter uppercase">Public Index</span>
                    </div>

                    <div className="flex gap-3">
                      <motion.button 
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.05)" }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onPreview(item)}
                        className="p-4 rounded-2xl text-slate-500 hover:text-white border border-white/5 transition-all bg-slate-900/50"
                      >
                        <BookText size={22} />
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.1, rotate: -5, backgroundColor: "#4f46e5" }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDownload(item)}
                        className="bg-indigo-600 text-white p-4 rounded-2xl shadow-xl shadow-indigo-900/40 transition-all border border-indigo-400/20"
                      >
                        <Download size={22} />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* High-Fidelity Contributor Tag */}
                <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between opacity-30 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-[0.3em]">CONTRIB_NODE</span>
                    <span className="text-[9px] font-black text-white tracking-widest font-mono uppercase">{item.sellerId.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-bold text-indigo-400 uppercase italic tracking-widest bg-indigo-500/5 px-3 py-1 rounded-full border border-indigo-500/10">
                    VERIFIED <Zap size={10} className="fill-indigo-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-40 bg-slate-900/20 rounded-[4rem] border border-white/5 border-dashed shadow-inner"
          >
            <div className="inline-block p-12 rounded-[2.5rem] bg-slate-900 shadow-2xl mb-8 border border-white/5 relative">
              <div className="absolute inset-0 bg-indigo-500/5 animate-pulse rounded-[2.5rem]" />
              <Search size={64} className="text-slate-700 relative z-10" />
            </div>
            <h3 className="text-4xl font-black text-white mb-3 uppercase italic tracking-tighter">Resource Not Indexed</h3>
            <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] italic">Try searching for Physics, CS, or Calculus protocols.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default NotesLibrary;
