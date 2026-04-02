import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileText, BookMarked, Tag, Info, CheckCircle2, Globe } from "lucide-react";

const CATEGORIES = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Economics", "History", "Biology", "Literature"];
const PRESET_IMAGES = [
  "https://images.unsplash.com/photo-1509228468518-180dd482180c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1518186239717-2e9b1367362f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1532187863486-abf2ad280a9b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800"
];

function UploadNote({ onAddNote }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Computer Science",
    image: PRESET_IMAGES[2]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    onAddNote({
      ...formData,
      price: 0 // Free academic content
    });
  };

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-6 sm:px-10 flex justify-center">
      <div className="max-w-4xl w-full">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center bg-indigo-500/10 p-5 rounded-[2rem] border border-indigo-500/20 mb-6">
            <UploadCloud className="text-indigo-400" size={42} />
          </div>
          <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Share Your <span className="text-indigo-400">KNOWLEDGE</span></h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] italic">Verified Contributor Network // #24BKT0098</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Study Material Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-10 rounded-[3rem] border-white/5 space-y-8">
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2">
                  <FileText size={12} className="text-indigo-400" /> Resource Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Physics Ch-4 Summary"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-950/50 border border-white/5 rounded-3xl p-5 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold tracking-tight italic text-lg"
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2">
                  <Tag size={12} className="text-indigo-400" /> Subject Domain
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-slate-950/50 border border-white/5 rounded-3xl p-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold appearance-none italic"
                >
                  {CATEGORIES.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                </select>
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2">
                  <BookMarked size={12} className="text-indigo-400" /> Select Cover Visual
                </label>
                <div className="grid grid-cols-4 gap-4">
                  {PRESET_IMAGES.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFormData({...formData, image: img})}
                      className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                        formData.image === img ? "border-indigo-500 scale-95 shadow-lg shadow-indigo-500/20" : "border-transparent opacity-50 grayscale hover:opacity-100 hover:grayscale-0 shadow-lg border-white/5"
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" />
                      {formData.image === img && <CheckCircle2 size={16} className="absolute top-2 right-2 text-indigo-400 bg-slate-950 rounded-full" />}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#4f46e5" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black uppercase italic tracking-[0.3em] text-xs flex items-center justify-center gap-4 shadow-xl shadow-indigo-900/40 mt-10 transition-all"
              >
                Broadcast to Library
                <UploadCloud size={24} />
              </motion.button>
            </form>
          </motion.div>

          {/* Academic Preview */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-indigo-500/5 border border-indigo-500/10 border-dashed rounded-[3rem] p-8 flex flex-col items-center justify-center text-center">
               <Info className="text-indigo-600 mb-4" size={32} />
               <h4 className="text-slate-400 font-bold uppercase tracking-widest text-[9px] mb-2 font-black italic">Notes Library Preview</h4>
               <p className="text-slate-600 text-[10px] uppercase font-bold tracking-[0.2em] max-w-[220px] leading-loose">This is how your academic contribution will be indexed globally.</p>
            </div>

            <div className="max-w-[320px] mx-auto w-full glass-card p-3 rounded-[2.5rem] border-indigo-500/20 shadow-2xl relative">
              <div className="absolute -top-4 -right-4 bg-indigo-500 text-white p-3 rounded-full shadow-lg z-10 animate-bounce border-4 border-slate-950">
                <Globe size={20} />
              </div>

              <div className="h-56 rounded-[2rem] overflow-hidden mb-5 bg-slate-800">
                <img src={formData.image} className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="px-3 pb-4">
                <h3 className="text-xl font-extrabold text-white uppercase italic tracking-tighter mb-2 line-clamp-1">{formData.name || "Untitled Resource"}</h3>
                <div className="flex justify-between items-end">
                   <div>
                    <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em] mb-1 italic">Knowledge Domain</p>
                    <span className="text-xs font-black text-indigo-400 italic tracking-tighter uppercase">{formData.category}</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-2xl text-slate-700 shadow-inner">
                    <CheckCircle2 size={24} />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 rounded-[2.5rem] p-8 border border-white/5">
               <p className="text-slate-500 font-bold uppercase tracking-[0.1em] text-[10px] leading-relaxed italic text-center">
                 "Our verification node will process your content instantly. Study resources are free and accessible to all verified students."
               </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default UploadNote;
