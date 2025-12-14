"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Full Stack Development",
    issuer: "Internshala Trainings",
    description: "Comprehensive training in full stack development covering MERN stack technologies",
  },
];

export default function Certificates() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="certificates"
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
            Certificates & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              variants={itemVariants}
              className="group glass rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                  <Award size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{cert.title}</h3>
                  <p className="text-purple-500 dark:text-purple-400 font-semibold text-sm">
                    {cert.issuer}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {cert.description}
              </p>
              <motion.a
                href="#"
                className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
                whileHover={{ x: 5 }}
              >
                View Certificate <ExternalLink size={16} />
              </motion.a>
            </motion.div>
          ))}

          {/* Achievement Card */}
          <motion.div
            variants={itemVariants}
            className="group glass rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white">
                <Award size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-1">Finalist</h3>
                <p className="text-purple-500 dark:text-purple-400 font-semibold text-sm">
                  KAVACH'23
                </p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              National-level cybersecurity hackathon organized by AICTE & MoE
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

