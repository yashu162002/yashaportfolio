import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollY } = useScroll();
  
  // More sophisticated scroll transforms
  const backgroundColor = useTransform(
    scrollY,
    [0, 100, 200],
    ["rgba(10, 15, 30, 0)", "rgba(10, 15, 30, 0.8)", "rgba(10, 15, 30, 0.98)"]
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(20px)"]
  );

  const boxShadow = useTransform(
    scrollY,
    [0, 100],
    ["0 0 0 rgba(0,0,0,0)", "0 10px 30px -10px rgba(0,0,0,0.5)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position with offset
      const sections = ["home", "skills", "projects", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  // Resume link
  const resumeLink = "https://drive.google.com/file/d/1xtFs0J3c1ZLRQolcMieDpZcSCW3UgUQ7/view?usp=drive_link";

  return (
    <>
      <motion.nav
        style={{
          backgroundColor,
          backdropFilter: backdropBlur,
          boxShadow,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo with Refined Animation */}
            <motion.a
              href="#home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-11 h-11 bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-500">
                    <span className="text-white font-bold text-xl tracking-tight">YT</span>
                  </div>
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl opacity-0 group-hover:opacity-60 blur-lg transition-opacity duration-500" />
                </div>
                <div className="hidden sm:block overflow-hidden">
                  <motion.span
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl font-light tracking-wide text-white/90"
                  >
                    Yashavanth
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-medium ml-1.5">T</span>
                  </motion.span>
                </div>
              </div>
            </motion.a>

            {/* Desktop Navigation - Centered */}
            <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
              <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-1">
                {navItems.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="relative px-5 py-2.5"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className={`relative z-10 text-sm font-medium tracking-wide transition-colors duration-300 ${
                      activeSection === item.href.substring(1)
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                    }`}>
                      {item.name}
                    </span>
                    
                    {/* Active Indicator */}
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl"
                        transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                      />
                    )}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Resume Button with Google Drive Link */}
              <motion.a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="hidden sm:flex items-center space-x-2.5 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white text-sm font-medium overflow-hidden group relative"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Resume</span>
                <svg 
                  className="relative z-10 w-4 h-4 transform group-hover:translate-y-0.5 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </motion.a>

              {/* Mobile Menu Button - Refined */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden relative w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="space-y-2">
                  <motion.span 
                    animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                    className="block w-5 h-0.5 bg-white rounded-full"
                  />
                  <motion.span 
                    animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="block w-5 h-0.5 bg-white rounded-full"
                  />
                  <motion.span 
                    animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                    className="block w-5 h-0.5 bg-white rounded-full"
                  />
                </div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Progress Bar - More Subtle */}
        <motion.div
          className="h-px bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400"
          style={{ 
            scaleX: useTransform(scrollY, [0, document.body.scrollHeight], [0, 1]),
            opacity: useTransform(scrollY, [0, 100, 200], [0, 0.5, 1])
          }}
        />
      </motion.nav>

      {/* Mobile Menu - More Sophisticated */}
      <motion.div
        initial={false}
        animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="fixed top-20 left-4 right-4 z-40 md:hidden pointer-events-none"
      >
        <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto">
          <div className="p-2 space-y-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                  activeSection === item.href.substring(1)
                    ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30"
                    : "hover:bg-white/5"
                }`}
              >
                <span className={`font-medium ${
                  activeSection === item.href.substring(1)
                    ? "text-white"
                    : "text-slate-300"
                }`}>
                  {item.name}
                </span>
              </motion.a>
            ))}
            
            {/* Mobile Resume Button with Google Drive Link */}
            <motion.a
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-3 px-4 py-3.5 mt-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white font-medium group"
              whileHover={{ scale: 1.02 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download Resume</span>
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Floating Action Button - More Elegant */}
      {isScrolled && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-gradient-to-r from-cyan-500/90 to-purple-600/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 border border-white/10"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>
      )}
    </>
  );
}