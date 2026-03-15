import { motion } from "framer-motion";
import { TypeAnimation } from 'react-type-animation';

// Subtle, elegant pattern
const patternUrl = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30 L30 30 L30 30 L30 30 Z' fill='%23ffffff' fill-opacity='0.02'/%3E%3C/svg%3E";

export default function Hero() {
  // Split name for individual character animation
  const firstName = "Yashavanth";
  const lastName = "T";

  // Container variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.3
      }
    }
  };

  const letterVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden bg-slate-950">
      {/* Sophisticated Animated Background */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
        
        {/* Subtle overlay pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ 
            backgroundImage: `url("${patternUrl}")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      
      {/* Refined Gradient Orbs - More Subtle Movement */}
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-20 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          scale: [1, 1.15, 1],
          x: [0, -50, 0],
          y: [0, 30, 0]
        }}
        transition={{ 
          duration: 22, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl"
      />

      {/* Subtle particle effect (optional) */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Elegant Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400/60 to-purple-400/60 uppercase tracking-[0.5em] text-xs md:text-sm mb-6 font-light">
            Welcome to my digital realm
          </p>
        </motion.div>

        {/* Premium Name Animation - Character by Character */}
        <div className="mb-4 overflow-hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center items-baseline gap-x-4"
          >
            {/* First name characters */}
            {firstName.split("").map((char, index) => (
              <motion.span
                key={`first-${index}`}
                variants={letterVariants}
                className="text-5xl md:text-7xl lg:text-8xl font-light text-white/90 inline-block"
                style={{
                  textShadow: "0 0 30px rgba(34,211,238,0.2)"
                }}
              >
                {char}
              </motion.span>
            ))}
            
            {/* Last name with special treatment */}
            <motion.span
              variants={letterVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 ml-2 inline-block"
              animate={{
                textShadow: [
                  "0 0 20px rgba(34,211,238,0.3)",
                  "0 0 40px rgba(168,85,247,0.3)",
                  "0 0 20px rgba(34,211,238,0.3)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {lastName}
            </motion.span>
          </motion.div>
        </div>

        {/* Refined Role Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-y-3" />
          <div className="text-xl md:text-2xl text-slate-400 mb-10 h-16 font-light tracking-wide">
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'AI Enthusiast',
                2000,
                'UI/UX Designer',
                2000,
                'Problem Solver',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="border-r-2 border-cyan-400/50 pr-2"
            />
          </div>
        </motion.div>

        {/* Elegant CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap gap-5 justify-center"
        >
          {/* Primary Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium rounded-2xl overflow-hidden shadow-2xl"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>Explore Projects</span>
              <svg 
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Subtle shimmer */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.button>
          
          {/* Secondary Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-xl relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>View Resume</span>
              <svg 
                className="w-4 h-4 transform group-hover:translate-y-0.5 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </span>
          </motion.button>
        </motion.div>

        {/* Elegant Social Links - Optional, can remove if not needed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="flex gap-4 justify-center mt-12"
        >
          {[
            { name: 'github', icon: 'M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.545 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z' },
            { name: 'linkedin', icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
            { name: 'twitter', icon: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' }
          ].map((social, index) => (
            <motion.a
              key={social.name}
              href={`#${social.name}`}
              whileHover={{ y: -3, scale: 1.1 }}
              className="group relative"
            >
              <div className="w-11 h-11 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <svg 
                  className="w-5 h-5 text-white/40 group-hover:text-white transition-colors duration-300" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d={social.icon} />
                </svg>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
          <div className="w-[2px] h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        </div>
      </motion.div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}