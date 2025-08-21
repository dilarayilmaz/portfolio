import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPalette, FaCode, FaGraduationCap, FaBriefcase, FaTools } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const AboutMe = ({ detailed = false }) => {
  const [selectedRole, setSelectedRole] = useState('ui-ux-designer');

  const roleContent = {
    'ui-ux-designer': {
      title: 'UI/UX Designer',
      description: 'Hi! I\'m Dilara, a creative and passionate UI/UX Designer with a strong focus on delivering aesthetic yet functional designs. I specialize in crafting user-centered digital experiences, blending visual appeal with usability.',
      highlights: [
        'I am proficient in design tools like Figma, Adobe XD, and have extensive experience in user research and prototyping.',
        'Over the years, I\'ve contributed to various design projects, creating intuitive interfaces that solve real user problems.',
        'I actively participated in UI/UX processes during my internship at Jotform and currently apply my skills at Agacla.',
      ],
      skills: ['UI/UX Design', 'User Research', 'Prototyping', 'Wireframing', 'Visual Design', 'Figma', 'Adobe XD']
    },
    'ui-ux-developer': {
      title: 'UI/UX Developer',
      description: 'Hi! I\'m Dilara, a UI/UX Developer who bridges the gap between design and development. I specialize in bringing beautiful designs to life with clean, efficient code while maintaining the user experience vision.',
      highlights: [
        'I am proficient in React, JavaScript, TypeScript, and modern frontend technologies, with a strong foundation in design principles.',
        'Over the years, I\'ve developed responsive web applications that combine beautiful design with excellent functionality.',
        'I actively participated in full-stack development during my internship at Jotform and currently apply my skills at Agacla.',
      ],
      skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Responsive Design', 'UI/UX Design', 'Frontend Development']
    }
  };

  const roles = [
    { id: 'ui-ux-designer', title: 'UI/UX Designer', icon: <FaPalette /> },
    { id: 'ui-ux-developer', title: 'UI/UX Developer', icon: <FaCode /> }
  ];

  const currentContent = roleContent[selectedRole];

  return (
    <section className="relative py-24 px-6 bg-white dark:bg-[#1C1C1E] text-center transition-colors duration-500">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-gold-200/10 via-gold-300/5 to-gold-400/3 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-metallic-300/10 via-metallic-400/5 to-metallic-500/3 rounded-full blur-3xl pointer-events-none"></div>

        <div className="absolute top-1/3 left-1/4 w-24 h-24 bg-glass-light dark:bg-glass-dark rounded-full blur-lg backdrop-blur-sm border border-white/20 dark:border-gray-600/20"></div>
        <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-glass-light dark:bg-glass-dark rounded-full blur-xl backdrop-blur-sm border border-white/20 dark:border-gray-600/20"></div>
      </div>

      <div className="absolute top-10 left-10 text-gold-400 text-6xl opacity-20 animate-float">✦</div>
      <div className="absolute bottom-10 right-10 text-metallic-400 text-6xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>✦</div>

      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-8 text-[#262626] dark:text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Me
      </motion.h2>

      <motion.div
        className="w-24 h-1 mx-auto bg-gradient-to-r from-[#B2F142] to-[#A0E034] mb-8 rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      ></motion.div>

      <motion.div
        className="flex justify-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <div className="flex flex-wrap gap-2 bg-glass-light dark:bg-glass-dark rounded-full p-2 backdrop-blur-md border border-white/20 dark:border-gray-600/20 shadow-glass">
          {roles.map(role => (
            <motion.button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 backdrop-blur-md border border-white/20 dark:border-gray-600/20 ${selectedRole === role.id
                ? 'bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] shadow-lg shadow-[#B2F142]/25'
                : 'text-[#262626] dark:text-white hover:bg-white/30 hover:shadow-metallic bg-glass-light dark:bg-glass-dark'
                }`}
              style={{ fontFamily: 'Poppins, sans-serif' }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {role.icon}
              {role.title}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.p
          key={selectedRole}
          className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          {currentContent.description}
        </motion.p>
      </AnimatePresence>

      {detailed && (
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRole}
            className="max-w-4xl mx-auto bg-glass-light dark:bg-glass-dark p-10 rounded-xl shadow-glass text-left space-y-10 transition-colors duration-500 backdrop-blur-md border border-white/20 dark:border-gray-600/20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="space-y-5 text-gray-700 dark:text-gray-300">
              {currentContent.highlights.map((text, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <FaCheckCircle className="text-[#B2F142] mt-1" />
                  <p>{text}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="bg-glass-light dark:bg-glass-dark p-6 rounded-lg hover:shadow-lg transition backdrop-blur-md border border-white/20 dark:border-gray-600/20"
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <h3 className="text-xl font-semibold mb-4 text-[#262626] dark:text-white flex items-center gap-2">
                <FaGraduationCap className="text-[#262626] dark:text-white w-5 h-5" />
                Education
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                <li>Bachelor's Degree in Software Engineering — EMU, Cyprus (2021 - 2025)</li>
                <li>Exchange Program — Eastern Illinois University, USA (2024)</li>
                <li>Kırklareli Science High School</li>
              </ul>
            </motion.div>

            {selectedRole === 'ui-ux-designer' && (
              <motion.div
                className="bg-glass-light dark:bg-glass-dark p-6 rounded-lg hover:shadow-lg transition backdrop-blur-md border border-white/20 dark:border-gray-600/20"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <h3 className="text-xl font-semibold mb-4 text-[#262626] dark:text-white flex items-center gap-2">
                  <FaBriefcase className="text-[#262626] dark:text-white w-5 h-5" />
                  Experience
                </h3>
                <div className="space-y-7">
                  <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                  <div>
                    <div className="text-lg font-bold text-[#262626] dark:text-white" style={{ fontFamily: 'Poppins' }}>2024</div>
                    <div className="text-base font-medium text-[#262626] dark:text-white mt-1" style={{ fontFamily: 'Poppins' }}>
                      UI/UX Designer Intern
                    </div>
                    <div className="text-sm italic text-gray-500 dark:text-gray-400 mt-1" style={{ fontFamily: 'Poppins' }}>
                      Jotform · Istanbul
                    </div>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                  <div>
                    <div className="text-lg font-bold text-[#262626] dark:text-white" style={{ fontFamily: 'Poppins' }}>2025</div>
                    <div className="text-base font-medium text-[#262626] dark:text-white mt-1" style={{ fontFamily: 'Poppins' }}>
                      UI/UX Developer & Social Media Manager
                    </div>
                    <div className="text-sm italic text-gray-500 dark:text-gray-400 mt-1" style={{ fontFamily: 'Poppins' }}>
                      Agacla
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#262626] dark:text-white flex items-center gap-2">
                <FaTools className="text-[#262626] dark:text-white w-5 h-5" />
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {currentContent.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] font-semibold rounded-full hover:scale-105 transition border border-[#B2F142]/30 shadow-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="flex justify-center mt-10">
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-[#B2F142] to-[#A0E034] rounded-full text-black font-bold hover:shadow-lg transition-all duration-300 shadow-[#B2F142]/25"
                style={{ fontFamily: 'Poppins' }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Download My Resume
              </motion.a>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {!detailed && (
        <motion.div
          className="flex justify-center items-center gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-gradient-to-r from-[#B2F142] to-[#A0E034] rounded-full text-black font-bold hover:shadow-lg transition-all duration-300 shadow-[#B2F142]/25"
            style={{ fontFamily: 'Poppins' }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Download My Resume
          </motion.a>

          <Link to="/about-me">
            <motion.button
              className="px-6 py-3 border-2 border-[#B2F142] rounded-full text-black dark:text-white font-bold hover:bg-[#F7FFEB] transition-all duration-300 backdrop-blur-md bg-glass-light dark:bg-glass-dark border-white/20 dark:border-gray-600/20"
              style={{ fontFamily: 'Poppins' }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              See More
            </motion.button>
          </Link>
        </motion.div>
      )}
    </section>
  );
};

export default AboutMe;
