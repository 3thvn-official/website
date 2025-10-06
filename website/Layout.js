
import React, { useState, useEffect, Suspense } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Music, Image, Mail, User, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navigationItems = [
  { title: "Music", url: createPageUrl("Music"), icon: Music },
  { title: "Gallery", url: createPageUrl("Gallery"), icon: Image },
  { title: "About", url: createPageUrl("About"), icon: User },
  { title: "Contact", url: createPageUrl("Contact"), icon: Mail }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cursorVariant, setCursorVariant] = useState("default");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      height: 16,
      width: 16,
      backgroundColor: "rgba(139, 95, 191, 0.8)",
      mixBlendMode: "screen",
    },
    text: {
      x: mousePosition.x - 50,
      y: mousePosition.y - 50,
      height: 100,
      width: 100,
      backgroundColor: "rgba(255, 255, 255, 1)",
      mixBlendMode: "difference",
    },
  };

  const textEnter = () => setCursorVariant("text");
  const textLeave = () => setCursorVariant("default");

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@900&display=swap');
        
        :root {
          --brand-purple: #8B5FBF;
          --brand-pink: #f5576c;
          --brand-blue: #667eea;
          --bg-dark: #02010a;
          --bg-light: #100f1c;
          --text-primary: #f0f0f0;
          --text-secondary: #a09eb8;
        }

        body {
          background-color: var(--bg-dark);
          background-image: radial-gradient(ellipse at top, var(--bg-light) 0%, var(--bg-dark) 70%);
          background-attachment: fixed;
          cursor: none;
        }
        
        * {
          font-family: 'Syne', sans-serif;
          cursor: none;
        }

        .logo-font {
          font-family: 'Exo 2', sans-serif;
          font-weight: 900;
          text-transform: uppercase;
        }
        
        .hyper-glass {
          background: rgba(2, 1, 10, 0.4);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        .text-glow {
          text-shadow: 0 0 8px var(--brand-purple), 0 0 20px var(--brand-purple);
        }

        .aurora-bg {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: 
            radial-gradient(ellipse at 20% 30%, var(--brand-blue) 0%, transparent 40%),
            radial-gradient(ellipse at 80% 60%, var(--brand-pink) 0%, transparent 40%);
          filter: blur(100px) opacity(0.15);
          pointer-events: none;
          z-index: -1;
        }
      `}</style>
      
      <div className="aurora-bg" />

      <motion.div
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none"
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
      
      <header className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8">
        <div className="flex justify-between items-center">
          <Link to={createPageUrl("Home")}>
            <motion.div
              onMouseEnter={textEnter} onMouseLeave={textLeave}
              className="text-4xl tracking-tighter logo-font"
            >
              3THVN
            </motion.div>
          </Link>
          <motion.button
            onMouseEnter={textEnter} onMouseLeave={textLeave}
            onClick={() => setMobileMenuOpen(true)}
            className="px-5 py-3 rounded-full hyper-glass text-sm font-bold uppercase tracking-widest"
          >
            Menu
          </motion.button>
        </div>
      </header>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0)" }}
            animate={{ clipPath: "circle(150% at 100% 0)" }}
            exit={{ clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] hyper-glass flex flex-col items-center justify-center space-y-10"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 md:top-8 md:right-8"
            >
              <X className="w-8 h-8" />
            </button>
            
            {navigationItems.map((item, i) => (
              <div key={item.title} className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                >
                  <Link to={item.url} onClick={() => setMobileMenuOpen(false)}>
                    <motion.div 
                      onMouseEnter={textEnter} onMouseLeave={textLeave}
                      className="text-6xl md:text-8xl font-extrabold uppercase text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      {item.title}
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={<div className="h-screen w-screen bg-black" />}>
        {children}
      </Suspense>

      <footer className="relative py-12 px-6 mt-32 text-center text-xs text-[var(--text-secondary)]">
        <p>© {new Date().getFullYear()} 3THVN. All rights reserved.</p>
        <p>A Digital Experience by Base44</p>
      </footer>
    </div>
  );
}
