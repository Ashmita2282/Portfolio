"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "YouTube Clone",
    description: "Video-sharing platform with authentication, video CRUD operations, and real-time features. Built with Redux for state management and MongoDB for data handling.",
    tech: ["React", "Redux", "MongoDB", "Node.js", "Express"],
    gradient: "from-red-500 to-pink-500",
  },
  {
    title: "Portfolio Website (MERN)",
    description: "Secure portfolio website using JWT authentication and MongoDB. Features clean and responsive UI built with Tailwind CSS.",
    tech: ["React", "MongoDB", "JWT", "Tailwind CSS", "Node.js"],
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    title: "Reactogram",
    description: "Social media platform built with MERN stack. Features CRUD operations, Redux state management, JWT authentication, Multer for image uploads, and Bcrypt.js for password hashing.",
    tech: ["React", "Redux", "MongoDB", "JWT", "Multer", "Bcrypt.js"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "ShoppyGlobe – E-Commerce App",
    description: "React-based shopping platform with cart management and dynamic routing. Features API-based product fetching, Redux, search functionality, and comprehensive error handling.",
    tech: ["React", "Redux", "API Integration", "Dynamic Routing"],
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="group glass rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all overflow-hidden relative border border-purple-500/10 hover:border-purple-500/30"
              whileHover={{ y: -8 }}
            >
              {/* Animated Gradient Overlay */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
              
              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold gradient-text group-hover:scale-105 transition-transform">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <motion.a
                      href="#"
                      className="group/btn p-3 glass rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-purple-500/20 hover:border-purple-500/50 relative overflow-hidden"
                      whileHover={{ scale: 1.15, rotate: [0, -10, 10, 0] }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Github size={20} className="relative z-10 text-gray-700 dark:text-gray-300 group-hover/btn:text-purple-500 transition-colors" />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                    <motion.a
                      href="#"
                      className="group/btn p-3 glass rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-blue-500/20 hover:border-blue-500/50 relative overflow-hidden"
                      whileHover={{ scale: 1.15, rotate: [0, 10, -10, 0] }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink size={20} className="relative z-10 text-gray-700 dark:text-gray-300 group-hover/btn:text-blue-500 transition-colors" />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIdx) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.3 + techIdx * 0.1 }}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white shadow-lg hover:shadow-xl transition-all cursor-default`}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

