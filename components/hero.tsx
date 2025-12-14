"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowDown, Code, Zap } from "lucide-react";
import Image from "next/image";

// Animated code snippet component
const CodeSnippet = () => {
  const codeLines = [
    { text: "const developer = {", delay: 0 },
    { text: "  name: 'Full Stack Developer',", delay: 0.2 },
    { text: "  stack: ['MongoDB', 'Express', 'React', 'Node'],", delay: 0.4 },
    { text: "  passion: 'Building amazing apps'", delay: 0.6 },
    { text: "};", delay: 0.8 },
  ];

  return (
    <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 glass rounded-xl p-4 font-mono text-xs opacity-60">
      <div className="flex gap-2 mb-2">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
      </div>
      {codeLines.map((line, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: line.delay, duration: 0.3 }}
          className="text-purple-300 dark:text-purple-400"
        >
          {line.text}
        </motion.div>
      ))}
    </div>
  );
};

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated Tech Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-pink-900/30 dark:from-purple-900/40 dark:via-blue-900/40 dark:to-pink-900/40" />
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-20 dark:opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating Tech Icons */}
      <motion.div
        className="absolute top-20 left-10 text-purple-400/20"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <Code size={40} />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-20 text-blue-400/20"
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        <Zap size={40} />
      </motion.div>

      {/* Code Snippet */}
      <CodeSnippet />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              variants={itemVariants}
              className="mb-6"
            >
              <motion.span
                className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4 border border-purple-500/30"
                whileHover={{ scale: 1.05, borderColor: "rgba(168, 85, 247, 0.5)" }}
              >
                <span className="inline-block mr-2">👋</span>
                Welcome to my Portfolio
              </motion.span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              <span className="block text-gray-700 dark:text-gray-300">Hi, I'm a</span>
              <motion.span
                className="block gradient-text bg-clip-text"
                animate={{
                  backgroundPosition: ["0%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                Full Stack Developer
              </motion.span>
              <motion.span
                className="block text-2xl sm:text-3xl md:text-4xl mt-4 font-normal text-gray-600 dark:text-gray-400"
                variants={itemVariants}
              >
                MERN Stack Specialist
              </motion.span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Building scalable web applications, RESTful APIs, and secure authentication systems
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <motion.a
                href="#contact"
                className="group px-8 py-4 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 text-white rounded-xl font-semibold flex items-center gap-2 shadow-2xl hover:shadow-purple-500/50 transition-all relative overflow-hidden"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Mail size={20} />
                  Get In Touch
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              <motion.a
                href="#projects"
                className="px-8 py-4 glass rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-purple-500/20"
                whileHover={{ scale: 1.05, y: -3, borderColor: "rgba(168, 85, 247, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
                <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 glass rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-purple-500/20"
                whileHover={{ scale: 1.15, rotate: [0, -10, 10, -10, 0], borderColor: "rgba(168, 85, 247, 0.5)" }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={24} className="text-gray-700 dark:text-gray-300 group-hover:text-purple-500 transition-colors" />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 glass rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-purple-500/20"
                whileHover={{ scale: 1.15, rotate: [0, 10, -10, 10, 0], borderColor: "rgba(168, 85, 247, 0.5)" }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin size={24} className="text-gray-700 dark:text-gray-300 group-hover:text-blue-500 transition-colors" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Avatar Section */}
          <motion.div
            variants={itemVariants}
            className="flex-shrink-0 relative"
          >
            <motion.div
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Glowing Ring */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 opacity-20 blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              {/* Avatar Container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20" />
                {/* Placeholder Avatar - Replace with your image */}
                <div className="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white text-6xl font-bold">
                  FS
                </div>
                {/* You can replace the above div with:
                <Image
                  src="/avatar.jpg"
                  alt="Profile"
                  fill
                  className="object-cover"
                  priority
                />
                */}
              </div>

              {/* Floating Tech Badges */}
              <motion.div
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-full text-sm font-semibold border border-purple-500/30"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                  React
                </span>
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-full text-sm font-semibold border border-blue-500/30"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Node.js
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-500 transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-sm font-medium">Scroll Down</span>
            <ArrowDown size={24} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

