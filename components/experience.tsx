"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award, Users } from "lucide-react";

const experience = [
  {
    type: "experience",
    title: "Full Stack Developer Intern",
    company: "Gristip Software's",
    period: "Jan 2024 – Apr 2024",
    description: [
      "Developed and maintained 3+ MERN stack applications with performance optimization and responsive UI",
      "Implemented secure authentication using JWT and Bcrypt.js",
      "Designed REST APIs using Node.js and Express.js",
      "Integrated MongoDB and tested APIs using Postman",
    ],
    icon: Briefcase,
    color: "from-blue-500 to-cyan-500",
  },
  {
    type: "education",
    title: "Bachelor of Technology – Computer Science & Engineering",
    company: "Gyan Ganga College of Technology, Jabalpur",
    period: "2020 – 2024",
    description: ["CGPA: 8.9"],
    icon: GraduationCap,
    color: "from-purple-500 to-pink-500",
  },
  {
    type: "responsibility",
    title: "Founder",
    company: "The Wings GGCT (Student Club)",
    period: "Led a team of 40 members",
    description: [
      "Trained 200+ students in C programming",
      "Organized 10+ events and engaged 800+ students",
    ],
    icon: Users,
    color: "from-green-500 to-emerald-500",
  },
  {
    type: "award",
    title: "Finalist",
    company: "KAVACH'23",
    period: "National-level cybersecurity hackathon",
    description: [
      "Organized by AICTE & MoE",
    ],
    icon: Award,
    color: "from-orange-500 to-red-500",
  },
];

export default function Experience() {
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

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="experience"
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
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-blue-600 to-pink-600 transform md:-translate-x-1/2" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-12"
          >
            {experience.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={`${item.type}-${index}`}
                  variants={itemVariants}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 transform -translate-x-1/2 z-10 border-4 border-white dark:border-gray-900" />

                  {/* Content Card */}
                  <div
                    className={`flex-1 glass rounded-2xl p-6 md:p-8 shadow-xl ml-12 md:ml-0 ${
                      index % 2 === 0 ? "md:mr-auto md:max-w-md" : "md:ml-auto md:max-w-md"
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${item.color} text-white`}
                      >
                        <Icon size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold mb-1">
                          {item.title}
                        </h3>
                        <p className="text-purple-500 dark:text-purple-400 font-semibold mb-1">
                          {item.company}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {item.period}
                        </p>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                      {item.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

