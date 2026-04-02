import { motion } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap, Zap, Globe, Binary, Sigma, Atom, FlaskConical, Dna } from "lucide-react";

const SUBJECTS = [
  { name: "Computer Science", icon: Binary, count: "2.4k", image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop", color: "indigo" },
  { name: "Mathematics", icon: Sigma, count: "1.8k", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop", color: "blue" },
  { name: "Physics", icon: Atom, count: "1.5k", image: "https://images.unsplash.com/photo-1632605405100-349f25769747?q=80&w=1000&auto=format&fit=crop", color: "azure" },
  { name: "Chemistry", icon: FlaskConical, count: "1.2k", image: "https://images.unsplash.com/photo-1532187863486-abf2ad280a9b?q=80&w=1000&auto=format&fit=crop", color: "emerald" },
  { name: "Biology", icon: Dna, count: "950+", image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1000&auto=format&fit=crop", color: "rose" }
];

function SubjectExplorer({ onSelectSubject }) {
  return (
    <section className="py-24 px-6 sm:px-10 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-azure-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black tracking-[0.4em] uppercase mb-6 italic"
          >
            <Globe size={14} /> Global Academic Nodes
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-6"
          >
            Explore <span className="text-indigo-400">Departmental</span> Indices
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-bold uppercase tracking-widest text-[10px] max-w-xl mx-auto leading-relaxed italic"
          >
            Access specialized knowledge nodes verified by the 24BKT0098 protocol. 
            Select a subject to initialize deep-sync.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SUBJECTS.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => onSelectSubject(subject.name)}
              className="group relative h-[400px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl border border-white/5 hover:border-indigo-500/50 transition-all duration-500"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img src={subject.image} alt={subject.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                <div className="bg-indigo-500 p-3 rounded-2xl w-fit mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-4 group-hover:translate-y-0 shadow-lg shadow-indigo-900/40">
                  <subject.icon className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-2 transform group-hover:-translate-y-1 transition-transform duration-500">{subject.name}</h3>
                <div className="flex items-center justify-between opacity-60 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[10px] font-black text-indigo-400 tracking-widest uppercase italic">{subject.count} RESOURCES</span>
                  <div className="bg-white/10 p-2 rounded-full transform rotate-45 group-hover:rotate-0 transition-transform duration-500 shadow-xl backdrop-blur-md border border-white/10">
                    <ArrowRight size={16} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Tanishq Lilhore - Branding Node */}
              <div className="absolute top-6 left-6 flex items-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity">
                <Zap size={10} className="text-indigo-400" />
                <span className="text-[8px] font-black text-white italic tracking-[0.2em]">NODE_24BKT0098</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <button className="bg-slate-900/40 backdrop-blur-md border border-white/5 py-4 px-10 rounded-[1.5rem] text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] hover:text-white hover:border-indigo-500/50 transition-all italic">
            Connect to Global Library Node #STU-98
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default SubjectExplorer;
