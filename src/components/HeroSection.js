import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowDown, FaDownload, FaEye, FaPalette, FaLaptopCode } from 'react-icons/fa';

const HeroSection = () => {
  const [selectedRole, setSelectedRole] = useState('ui-ux-designer');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const roles = [
    { id: 'ui-ux-designer', title: 'UI/UX Designer', description: 'User-centered design & prototyping', icon: <FaPalette className="w-6 h-6" /> },
    { id: 'ui-ux-developer', title: 'UI/UX Developer', description: 'Frontend development & design implementation', icon: <FaLaptopCode className="w-6 h-6" /> }
  ];

  const currentRole = roles.find(role => role.id === selectedRole);

  const scrollToProjects = () => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" className="relative flex flex-col md:flex-row items-center justify-center min-h-screen bg-white dark:bg-[#1C1C1E] overflow-hidden px-4 transition-colors duration-500">

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-[#B2F142]/10 via-[#B287FD]/5 to-[#B2F142]/10 dark:from-[#B2F142]/15 dark:via-[#B287FD]/10 dark:to-[#B2F142]/15 rounded-full blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-[#B287FD]/10 via-[#B2F142]/5 to-[#B287FD]/10 dark:from-[#B287FD]/15 dark:via-[#B2F142]/10 dark:to-[#B287FD]/15 rounded-full blur-3xl pointer-events-none"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-1/4 left-0 w-full h-32 bg-gradient-to-r from-transparent via-[#B2F142]/5 to-transparent dark:from-transparent dark:via-[#B2F142]/10 dark:to-transparent"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <motion.div
          className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#B287FD]/20 dark:via-[#B287FD]/30 to-transparent"
          animate={{
            x: ['100%', '-100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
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
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <motion.div
        className="flex flex-col items-start text-left z-10 max-w-2xl"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >



        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight tracking-tight"
          style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="bg-gradient-to-r from-[#262626] via-[#262626] to-[#262626] dark:from-white dark:via-white dark:to-white bg-clip-text text-transparent">
            Dilara
          </span>
          <br />
          <span className="font-bold bg-gradient-to-r from-[#B2F142] via-[#B287FD] to-[#B2F142] bg-clip-text text-transparent">
            Yılmaz
          </span>
        </motion.h1>

        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {roles.map(role => (
            <motion.button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-300 flex items-center gap-3 backdrop-blur-sm border ${selectedRole === role.id
                ? 'bg-[#B2F142] text-[#262626] shadow-lg shadow-[#B2F142]/50 border-[#B2F142]'
                : 'bg-white/60 dark:bg-[#262626]/60 text-[#262626] dark:text-white hover:bg-white/80 dark:hover:bg-[#262626]/80 border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-lg">{role.icon}</span>
              {role.title}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRole}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-6"
          >
            <motion.p
              className="text-xl text-[#262626] dark:text-white font-medium"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {currentRole.title}
            </motion.p>

            <motion.p
              className="text-lg text-gray-600 dark:text-gray-300 mt-2 max-w-md leading-relaxed font-light"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {currentRole.description}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <motion.button
            className="px-8 py-4 bg-[#B2F142] text-[#262626] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 border border-[#B2F142] hover:bg-[#A0E034] relative overflow-hidden group"
            style={{ fontFamily: 'Inter, sans-serif' }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToProjects}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#B2F142]/20 to-transparent rounded-full blur-sm"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <FaEye className="w-4 h-4 relative z-10" />
            <span className="relative z-10">View My Work</span>
          </motion.button>

          <motion.button
            className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-[#262626] dark:text-white font-semibold rounded-full hover:bg-gray-50 dark:hover:bg-[#262626] hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 flex items-center gap-3 backdrop-blur-sm"
            style={{ fontFamily: 'Inter, sans-serif' }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaDownload className="w-4 h-4" />
            Download CV
          </motion.button>
        </motion.div>

        <motion.div
          className="mt-16 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.p
            className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-light"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Scroll to explore
          </motion.p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative"
          >
            <motion.div
              className="absolute inset-0 bg-[#B2F142]/20 rounded-full blur-sm"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <FaArrowDown className="text-[#B2F142] text-lg relative z-10" />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-12 md:mt-0 md:ml-16 z-10 relative"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.6, type: "spring", stiffness: 100 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#B2F142]/30 via-[#B287FD]/20 to-[#B2F142]/30 dark:from-[#B2F142]/40 dark:via-[#B287FD]/30 dark:to-[#B2F142]/40 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#B287FD]/20 via-[#B2F142]/15 to-[#B287FD]/20 dark:from-[#B287FD]/30 dark:via-[#B2F142]/20 dark:to-[#B287FD]/30 rounded-full blur-xl"
          animate={{
            scale: [1.05, 1, 1.05],
            opacity: [0.3, 0.6, 0.3],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#B2F142]/20 to-[#B287FD]/20 dark:from-[#B2F142]/20 dark:to-[#B287FD]/20 rounded-full blur-lg"
          animate={{
            scale: [1, 1.02, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <img
          src="/avatar.png"
          alt="Dilara's Avatar"
          className="w-48 md:w-64 lg:w-72 relative z-10 drop-shadow-2xl rounded-full border-2 border-gray-300 dark:border-gray-600"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
