import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import NotesLibrary from "./components/NotesLibrary";
import DownloadDrawer from "./components/DownloadDrawer";
import Login from "./components/Login";
import Toast from "./components/Toast";
import UploadNote from "./components/UploadNote";
import Dashboard from "./components/Dashboard";
import NoteViewer from "./components/NoteViewer";
import SubjectExplorer from "./components/SubjectExplorer";

const INITIAL_NOTES = [
  { 
    id: 1, 
    name: "Advanced Calculus - Chapter 4 (Derivatives)", 
    price: 0, 
    category: "Mathematics",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 2, 
    name: "Quantum Mechanics: The Schrödinger Equation", 
    price: 0, 
    category: "Physics",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1632605405100-349f25769747?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 3, 
    name: "React.js Hooks: useState & useEffect Patterns", 
    price: 0, 
    category: "Computer Science",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 4, 
    name: "Microeconomics: Supply and Demand Theory", 
    price: 0, 
    category: "Economics",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 5, 
    name: "Organic Chemistry: Carbon-Based Reactions", 
    price: 0, 
    category: "Chemistry",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1532187863486-abf2ad280a9b?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 6, 
    name: "Medieval History: The Rise of Empires", 
    price: 0, 
    category: "History",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1461360228754-6e81c478c882?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 7, 
    name: "Molecular Biology: Cellular Foundations", 
    price: 0, 
    category: "Biology",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
  { 
    id: 8, 
    name: "Literary Analysis: Classic Prosaic Forms", 
    price: 0, 
    category: "Literature",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=1000&auto=format&fit=crop",
    sellerId: "admin_tanishq"
  },
];

function App() {
  const [page, setPage] = useState("home");
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [downloads, setDownloads] = useState([]);
  const [user, setUser] = useState(null); // { name: string, role: 'student' | 'contributor', id: string }
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [toast, setToast] = useState({ isVisible: false, message: "" });
  const [globalNodes, setGlobalNodes] = useState(2498);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlobalNodes(p => p + (Math.random() > 0.5 ? 1 : -1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message) => {
    setToast({ isVisible: true, message });
    setTimeout(() => setToast({ isVisible: false, message: "" }), 3000);
  };

  const addToLibrary = (note) => {
    setDownloads((prev) => {
      const existing = prev.find((item) => item.id === note.id);
      if (existing) return prev;
      return [...prev, { ...note, downloadDate: new Date().toISOString() }];
    });
    showToast(`"${note.name}" Added to Library`);
  };

  const removeNote = (id) => {
    setDownloads((prev) => prev.filter((item) => item.id !== id));
  };

  const addNoteListing = (newNote) => {
    const noteWithId = {
      ...newNote,
      id: Date.now(),
      rating: 5.0,
      sellerId: user?.id || "anonymous_student"
    };
    setNotes((prev) => [noteWithId, ...prev]);
    showToast("Study Material Shared Successfully!");
    setPage("library");
  };

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen selection:bg-indigo-500 selection:text-white">
      <Navbar 
        setPage={setPage} 
        downloads={downloads} 
        user={user} 
        setIsDrawerOpen={() => setIsDrawerOpen(true)} 
      />

      <NoteViewer 
        note={selectedNote} 
        isOpen={!!selectedNote} 
        onClose={() => setSelectedNote(null)} 
        onDownload={addToLibrary}
      />

      <DownloadDrawer 
        downloads={downloads} 
        isOpen={isDrawerOpen} 
        setIsOpen={setIsDrawerOpen}
        removeNote={removeNote}
      />

      <Toast 
        message={toast.message} 
        isVisible={toast.isVisible} 
        setIsVisible={(val) => setToast({ ...toast, isVisible: val })}
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {page === "home" && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Hero setPage={setPage} globalNodes={globalNodes} />
              <SubjectExplorer onSelectSubject={(sub) => {
                setPage("library");
                // Note: The NotesLibrary component will need to be updated to handle initial filters if needed,
                // or we can just scroll the library into view.
              }} />
            </motion.div>
          )}

          {page === "library" && (
            <motion.div
              key="library"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <NotesLibrary 
                notes={notes}
                onDownload={addToLibrary} 
                onPreview={(note) => setSelectedNote(note)}
              />
            </motion.div>
          )}

          {page === "upload" && (
            <motion.div
              key="upload"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <UploadNote onAddNote={addNoteListing} />
            </motion.div>
          )}

          {page === "dashboard" && (
            <motion.div
              key="dashboard"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Dashboard user={user} downloads={downloads} notes={notes} />
            </motion.div>
          )}

          {page === "login" && (
            <motion.div
              key="login"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Login setUser={(u) => { setUser(u); setPage("home"); }} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 0)', backgroundSize: '30px 30px' }} 
      />
    </div>
  );
}

export default App;