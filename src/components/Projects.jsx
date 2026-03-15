import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "Conjunctivitis Detector",
    description: "Deep learning eye disease detection",
    longDescription: "Advanced computer vision system that detects eye diseases from images with 95% accuracy, helping in early diagnosis and treatment. Features real-time analysis and detailed reports.",
    link: "https://conjunctivitis-frontend16.vercel.app",
    tags: ["Python", "TensorFlow", "OpenCV", "Flask"],
    icon: "👁️",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/tensorflow.svg",
    gradient: "from-purple-500 to-pink-500",
    stats: "95% Accuracy",
    category: "AI/ML",
    featured: true
  },
  {
    title: "AI Matcher",
    description: "AI-based job matching platform",
    longDescription: "Intelligent platform using machine learning algorithms to match candidates with ideal job opportunities based on skills, experience, preferences, and cultural fit. Achieves 98% matching accuracy.",
    link: "https://ai-matcher-two.vercel.app/",
    tags: ["Java", "Python", "Javascript", "SQL", "React.js"],
    icon: "🤖",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/react.svg",
    gradient: "from-cyan-500 to-blue-500",
    stats: "98% Match Rate",
    category: "Full Stack",
    featured: true
  },
  {
    title: "UBDTCE College Portal",
    description: "Complete college management system",
    longDescription: "Comprehensive college portal for UBDTCE featuring student registration, attendance tracking, exam results, faculty management, and notice board. Built with PHP and MySQL for robust data management.",
    link: "#", // No link available yet
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    icon: "🏛️",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/php.svg",
    gradient: "from-indigo-500 to-purple-600",
    stats: "Performance: 90+",
    category: "Web Application",
    featured: true
  },
  {
    title: "Temple SPA",
    description: "Modern single-page temple website",
    longDescription: "Beautifully crafted single-page application for a temple with immersive design, smooth animations, virtual darshan, event calendar, and donation integration. Built with modern React practices.",
    link: "https://maaramma-medehalli.netlify.app/",
    tags: ["React", "Tailwind CSS", "Framer Motion", "React Router"],
    icon: "🛕",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/tailwindcss-icon.svg",
    gradient: "from-amber-500 to-orange-600",
    stats: "Performance: 98",
    category: "Frontend",
    featured: true
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather application",
    longDescription: "Interactive weather dashboard with real-time data, 7-day forecasts, interactive maps, and location-based recommendations. Features beautiful animations and responsive design.",
    link: "#",
    tags: ["JavaScript", "API Integration", "Chart.js", "CSS3"],
    icon: "🌤️",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/javascript.svg",
    gradient: "from-yellow-400 to-amber-500",
    stats: "Live Data",
    category: "Mini Project",
    featured: false
  },
  {
    title: "Task Manager",
    description: "Productivity app with kanban board",
    longDescription: "Feature-rich task management application with drag-and-drop kanban board, team collaboration, real-time updates, and progress tracking. Perfect for agile project management.",
    link: "#",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    icon: "📋",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/nodejs-icon.svg",
    gradient: "from-green-400 to-emerald-500",
    stats: "Real-time Sync",
    category: "Full Stack",
    featured: false
  }
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const featuredProjects = projects.filter(p => p.featured);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <section id="projects" className="relative py-32 px-4 overflow-hidden bg-slate-950">
      {/* Sophisticated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
      </div>

      {/* Elegant Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Animated Orbs */}
      <motion.div
        animate={{ 
          y: [0, 40, 0],
          x: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          y: [0, -40, 0],
          x: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Title - Simplified */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {/* Featured Projects */}
          {featuredProjects.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-white/80 mb-6 flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full mr-3" />
                Featured Work
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProjects.map((project, index) => (
                  <ProjectCard 
                    key={project.title}
                    project={project}
                    index={index}
                    hoveredIndex={hoveredIndex}
                    setHoveredIndex={setHoveredIndex}
                    variants={itemVariants}
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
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

// Separate Project Card Component
function ProjectCard({ project, index, hoveredIndex, setHoveredIndex, variants }) {
  const handleProjectClick = (e) => {
    if (project.link === "#") {
      e.preventDefault();
      alert("Project link coming soon!");
    }
  };

  return (
    <motion.div
      variants={variants}
      onHoverStart={() => setHoveredIndex(index)}
      onHoverEnd={() => setHoveredIndex(null)}
      className="group relative"
    >
      {/* Card Container */}
      <div className="relative h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-700">
        
        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />

        {/* Card Content */}
        <div className="relative p-8">
          {/* Header with Logo */}
          <div className="flex items-start justify-between mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center p-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <img 
                  src={project.logo} 
                  alt={project.title}
                  className="w-full h-full object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<span class="text-4xl">${project.icon}</span>`;
                  }}
                />
              </div>
              <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-700 -z-10`} />
            </div>
            
            {/* Stats Badge */}
            <div className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs font-medium text-cyan-400">
              {project.stats}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-500">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-slate-400 mb-3 line-clamp-2">
            {project.description}
          </p>

          {/* Category Badge */}
          <div className="mb-4">
            <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400 border border-white/5">
              {project.category}
            </span>
          </div>

          {/* Long Description (appears on hover) */}
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={hoveredIndex === index ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-slate-300 mb-4 overflow-hidden leading-relaxed"
          >
            {project.longDescription}
          </motion.p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.slice(0, 4).map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-2.5 py-1 text-xs text-slate-500">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* View Project Link */}
          <motion.a
            href={project.link}
            target={project.link !== "#" ? "_blank" : "_self"}
            rel={project.link !== "#" ? "noopener noreferrer" : ""}
            onClick={handleProjectClick}
            className="inline-flex items-center space-x-2 text-cyan-400 group/link"
            whileHover={{ x: 5 }}
          >
            <span className="text-sm font-medium">
              {project.link !== "#" ? "View Project" : "Coming Soon"}
            </span>
            {project.link !== "#" ? (
              <svg 
                className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            ) : (
              <svg 
                className="w-4 h-4 opacity-50" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </motion.a>
        </div>

        {/* Bottom Gradient Bar */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`} />
      </div>

      {/* Decorative Border Glow */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700 -z-10`} />
    </motion.div>
  );
}