import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

// Real brand logo SVGs (you can also install a logo library like brand-logos or @ridemountainpig/svgl-react)
const skills = [
  { 
    name: "React", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/react.svg",
    color: "from-cyan-400 to-blue-500",
    description: "Building interactive UIs with modern React patterns",
    category: "frontend"
  },
  { 
    name: "Node.js", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/nodejs-icon.svg",
    color: "from-green-400 to-emerald-500",
    description: "Scalable backend services and APIs",
    category: "backend"
  },
  { 
    name: "MongoDB", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/mongodb-icon.svg",
    color: "from-green-500 to-teal-500",
    description: "Database design and optimization",
    category: "database"
  },
  { 
    name: "Tailwind CSS", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/tailwindcss-icon.svg",
    color: "from-sky-400 to-cyan-500",
    description: "Beautiful, responsive designs with utility classes",
    category: "frontend"
  },
  { 
    name: "Python", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/python.svg",
    color: "from-yellow-400 to-amber-500",
    description: "Data processing and automation",
    category: "backend"
  },
  { 
    name: "Flask", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/flask.svg",
    color: "from-gray-600 to-gray-800",
    description: "Lightweight web applications",
    category: "backend"
  },
  { 
    name: "TensorFlow", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/tensorflow.svg",
    color: "from-orange-500 to-red-500",
    description: "Machine learning and AI models",
    category: "ai"
  },
  { 
    name: "Docker", 
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/docker-icon.svg",
    color: "from-blue-500 to-indigo-600",
    description: "Containerization and deployment",
    category: "devops"
  }
];

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  const categories = [
    { id: "all", label: "All", icon: "⊹" },
    { id: "frontend", label: "Frontend", icon: "⚡" },
    { id: "backend", label: "Backend", icon: "⚙️" },
    { id: "database", label: "Database", icon: "🗄️" },
    { id: "devops", label: "DevOps", icon: "🚀" },
    { id: "ai", label: "AI/ML", icon: "🧠" }
  ];

  const filteredSkills = activeFilter === "all" 
    ? skills 
    : skills.filter(skill => skill.category === activeFilter);

  // Mouse move effect for sophisticated background
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative py-32 px-4 overflow-hidden bg-slate-950"
    >
      {/* Sophisticated Animated Background */}
      <div 
        className="absolute inset-0 opacity-20 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(34, 211, 238, 0.2) 0%, rgba(168, 85, 247, 0.1) 25%, transparent 60%)`,
        }}
      />
      
      {/* Elegant Gradient Lines */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" />
      </div>

      {/* Refined Floating Orbs */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
      />

      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header - Refined */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-cyan-400 text-sm tracking-wider">
              Technical Expertise
            </span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Crafting Digital{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Excellence
            </span>
          </h2>
          
          <p className="text-slate-400 max-w-3xl mx-auto text-lg font-light leading-relaxed">
            Leveraging modern technologies to build scalable, performant, 
            and beautifully crafted applications
          </p>
        </motion.div>

        {/* Elegant Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-500 overflow-hidden ${
                activeFilter === category.id
                  ? "text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {/* Background with glassmorphism */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${
                activeFilter === category.id
                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 backdrop-blur-md border border-cyan-500/30"
                  : "bg-white/5 backdrop-blur-sm border border-white/5 group-hover:bg-white/10"
              }`} />
              
              {/* Content */}
              <span className="relative z-10 flex items-center space-x-2">
                <span className="text-lg">{category.icon}</span>
                <span>{category.label}</span>
              </span>

              {/* Shimmer effect for active */}
              {activeFilter === category.id && (
                <motion.div
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid with Real Logos */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              onHoverStart={() => setHoveredSkill(index)}
              onHoverEnd={() => setHoveredSkill(null)}
              className="group relative"
            >
              {/* Main Card - Premium Design */}
              <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/5 rounded-3xl p-6 overflow-hidden hover:border-white/20 transition-all duration-700">
                
                {/* Gradient Background on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.15 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color}`}
                />
                
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                  }} />
                </div>

                {/* Logo Container */}
                <div className="relative mb-5">
                  <div className="w-16 h-16 mx-auto bg-white/5 rounded-2xl flex items-center justify-center p-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    <img 
                      src={skill.logo} 
                      alt={skill.name}
                      className="w-full h-full object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<span class="text-3xl">⚡</span>';
                      }}
                    />
                  </div>
                  
                  {/* Premium Glow Effect */}
                  <div className={`absolute -inset-2 bg-gradient-to-r ${skill.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700 -z-10`} />
                </div>

                {/* Skill Name */}
                <h3 className="text-xl font-semibold text-white text-center mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-500">
                  {skill.name}
                </h3>

                {/* Category Badge */}
                <div className="flex justify-center">
                  <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400 border border-white/5">
                    {skill.category}
                  </span>
                </div>

                {/* Hover Description Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={hoveredSkill === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute -bottom-20 left-0 right-0 bg-slate-900/95 backdrop-blur-md border border-white/10 rounded-xl p-3 text-xs text-slate-300 shadow-2xl z-20 text-center"
                >
                  {skill.description}
                </motion.div>
              </div>

              {/* Decorative Border Ring */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${skill.color} rounded-3xl opacity-0 group-hover:opacity-30 blur transition-all duration-700 -z-10`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Count Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center mt-16"
        >
          <div className="px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-slate-400 text-sm">
            <span className="text-cyan-400 font-semibold">{filteredSkills.length}</span> technologies mastered
          </div>
        </motion.div>

        {/* Decorative Bottom Accent */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 4s ease infinite;
          background-size: 200% auto;
        }
      `}</style>
    </section>
  );
}