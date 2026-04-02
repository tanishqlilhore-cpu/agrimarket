import { Library, User, GraduationCap, Home, BookOpen, BarChart3, UploadCloud } from "lucide-react";
import { motion } from "framer-motion";

function Navbar({ setPage, downloads, user, setIsDrawerOpen }) {
  const isContributor = user?.role === "contributor";

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-4 bg-slate-950/40 backdrop-blur-xl border-b border-white/5 flex justify-between items-center transition-all duration-300"
    >
      <motion.div 
        whileHover={{ scale: 1.05 }}
        onClick={() => setPage("home")}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <div className="bg-indigo-500/20 p-2 rounded-xl group-hover:bg-indigo-500/30 transition-colors">
          <GraduationCap className="text-indigo-400" size={24} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white uppercase italic">
          Note<span className="text-indigo-400 font-black italic drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">SPACE</span>
        </h1>
      </motion.div>

      <div className="flex items-center gap-2 lg:gap-4">
        <button 
          onClick={() => setPage("home")} 
          className="btn-ghost flex items-center gap-2 text-sm"
        >
          <Home size={18} />
          <span className="hidden xl:inline">Home</span>
        </button>
        <button 
          onClick={() => setPage("library")} 
          className="btn-ghost flex items-center gap-2 text-sm"
        >
          <BookOpen size={18} />
          <span className="hidden xl:inline">Library</span>
        </button>

        {user && (
          <button 
            onClick={() => setPage("upload")} 
            className="btn-ghost flex items-center gap-2 text-indigo-400 font-bold text-sm bg-indigo-500/5 hover:bg-indigo-500/10"
          >
            <UploadCloud size={18} />
            <span className="hidden xl:inline">Upload Notes</span>
          </button>
        )}

        {user && (
          <button 
            onClick={() => setPage("dashboard")} 
            className="btn-ghost flex items-center gap-2 text-sm"
          >
            <BarChart3 size={18} />
            <span className="hidden xl:inline">Study Portal</span>
          </button>
        )}
        
        <div className="w-[1px] h-6 bg-white/10 mx-2" />

        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={setIsDrawerOpen} 
          className="relative bg-indigo-500/10 p-3 rounded-full hover:bg-indigo-500/20 transition-colors text-indigo-400 group"
        >
          <Library size={22} className="group-hover:rotate-12 transition-transform" />
          {downloads.length > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-indigo-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-900"
            >
              {downloads.length}
            </motion.span>
          )}
        </motion.button>

        <button 
          onClick={() => setPage("login")} 
          className="btn-primary flex items-center gap-2 ml-2 text-sm"
        >
          <User size={18} />
          <span className="hidden sm:inline">
            {user ? user.name.split(" ")[0] : "Login"}
          </span>
        </button>
      </div>
    </motion.nav>
  );
}

export default Navbar;