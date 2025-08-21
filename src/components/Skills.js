import React, { useState } from 'react';
import { FaFigma, FaReact, FaMobile, FaCode, FaPalette, FaUsers, FaLaptopCode, FaLightbulb } from "react-icons/fa";
import { SiAdobexd, SiJavascript, SiTypescript, SiTailwindcss, } from "react-icons/si";
import { motion, } from "framer-motion";

const Skills = () => {
  const [selectedRole, setSelectedRole] = useState('ui-ux-designer');

  const roleSkills = {
    'ui-ux-designer': [
      { id: 1, name: 'Figma', icon: <FaFigma size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Design Tools', },
      { id: 2, name: 'Adobe XD', icon: <SiAdobexd size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Design Tools', },
      { id: 3, name: 'User Research', icon: <FaUsers size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Research', },
      { id: 4, name: 'Prototyping', icon: <FaPalette size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Design Process', },
      { id: 5, name: 'Wireframing', icon: <FaCode size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Design Process' },
      { id: 6, name: 'UI Design', icon: <FaPalette size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Design Process', },
    ],
    'ui-ux-developer': [
      { id: 1, name: 'React', icon: <FaReact size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Frontend', },
      { id: 2, name: 'JavaScript', icon: <SiJavascript size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Programming', },
      { id: 3, name: 'TypeScript', icon: <SiTypescript size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Programming', },
      { id: 4, name: 'Tailwind CSS', icon: <SiTailwindcss size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Styling', },
      { id: 5, name: 'Figma', icon: <FaFigma size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Design Tools', },
      { id: 6, name: 'Responsive Design', icon: <FaMobile size={40} className="text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" />, category: 'Frontend', },
    ]
  };

  const roles = [
    { id: 'ui-ux-designer', title: 'UI/UX Designer', icon: <FaPalette className="w-5 h-5" /> },
    { id: 'ui-ux-developer', title: 'UI/UX Developer', icon: <FaLaptopCode className="w-5 h-5" /> },
  ];

  const currentSkills = roleSkills[selectedRole];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-20 px-6 bg-white dark:bg-[#1C1C1E] text-center transition-colors duration-500">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-[#B2F142]/10 via-[#B287FD]/5 to-[#B2F142]/10 dark:from-[#B2F142]/15 dark:via-[#B287FD]/10 dark:to-[#B2F142]/15 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-[#B287FD]/10 via-[#B2F142]/5 to-[#B287FD]/10 dark:from-[#B287FD]/15 dark:via-[#B2F142]/10 dark:to-[#B287FD]/15 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-[#B2F142] to-[#B287FD] dark:from-[#B2F142] dark:to-[#B287FD] rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}
      </div>

      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-8 text-[#262626] dark:text-white"
        style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Skills
      </motion.h2>

      {/* Role Selector */}
      <motion.div
        className="flex justify-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex flex-wrap gap-3 bg-white/30 dark:bg-[#2C2C2E]/30 rounded-full p-3 backdrop-blur-sm">
          {roles.map(role => (
            <motion.button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${selectedRole === role.id
                ? 'bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] shadow-lg scale-105'
                : 'text-[#262626] dark:text-white hover:bg-white/40 hover:scale-105 backdrop-blur-sm'
                }`}
              style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="group-hover:text-[#B2F142] transition-colors duration-300">
                {role.icon}
              </div>
              {role.title}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 max-w-6xl mx-auto px-4 sm:px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={selectedRole}
      >
        {currentSkills.map(skill => (
          <motion.div
            key={skill.id}
            className="group relative flex flex-col items-center p-4 sm:p-6 rounded-2xl bg-white/80 dark:bg-[#2C2C2E]/80 shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-gray-200/50 dark:border-[#3A3A3C]/50 hover:border-[#B2F142]/30 hover:shadow-[#B2F142]/20"
            variants={itemVariants}
            whileHover={{
              y: -8,
              scale: 1.05,
              rotateY: 5,
              rotateX: 2,
              transition: { duration: 0.3 }
            }}
          >


            <div className="p-3 sm:p-4 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#3C3C3E] dark:to-[#2C2C2E] mb-3 sm:mb-4 group-hover:scale-110 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#B2F142]/10 group-hover:to-[#B287FD]/10">
              {skill.icon}
            </div>

            <p className="text-sm font-semibold text-[#262626] dark:text-white text-center mb-1" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
              {skill.name}
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
              {skill.category}
            </p>


          </motion.div>
        ))}
      </motion.div>


      <motion.div
        className="mt-12 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-lg text-[#666] dark:text-gray-300 leading-relaxed flex items-center justify-center gap-2" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
          {selectedRole === 'ui-ux-designer' && (
            <>
              <FaLightbulb className="text-[#B2F142] w-5 h-5" />
              Passionate about creating user-centered designs that solve real problems and delight users
            </>
          )}
          {selectedRole === 'ui-ux-developer' && (
            <>
              <FaLaptopCode className="text-[#B2F142] w-5 h-5" />
              Bridging the gap between design and development with clean, efficient code and beautiful interfaces
            </>
          )}
        </p>
      </motion.div>
    </section>
  );
};

export default Skills;
