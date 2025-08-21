import React, { useState } from 'react';
import projectsData from '../data/projects';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaSearch, FaLightbulb, FaPalette, FaCode } from 'react-icons/fa';

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Web', 'App', 'Screens', 'UI elements'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter(project => project.category === selectedCategory);

  const designProcessSteps = [
    {
      number: '01',
      icon: FaSearch,
      title: 'Research',
      description: 'I discover user needs through interviews and competitive analysis.',
      color: '#6B7280'
    },
    {
      number: '02',
      icon: FaLightbulb,
      title: 'Concept',
      description: 'I test initial ideas with wireframes and prototypes.',
      color: '#6B7280'
    },
    {
      number: '03',
      icon: FaPalette,
      title: 'Design',
      description: 'I make UI/UX intuitive with micro-interactions.',
      color: '#6B7280'
    },
    {
      number: '04',
      icon: FaCode,
      title: 'Development',
      description: 'I share Figma prototypes with developers to test feasibility.',
      color: '#6B7280'
    }
  ];

  const scrollToProjects = () => {
    const projectsSection = document.querySelector('.projects-section');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 px-6 bg-gradient-to-r from-[#F5F5F5] to-[#F5F5F5] dark:from-[#1C1C1E] dark:to-[#1C1C1E] text-center transition-colors duration-500">
      <div className="absolute top-10 left-10 text-[#B2F142] text-6xl opacity-20">✦</div>
      <div className="absolute bottom-10 right-10 text-[#B287FD] text-6xl opacity-20">✦</div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto mb-16"
      >
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4 text-[#262626] dark:text-white"
          style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          My Design Approach
        </motion.h1>

        <motion.p
          className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          I put users at the center of every project. The steps I take from research to development aim to create both intuitive and enjoyable experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            {designProcessSteps.map((step, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, color: '#B2F142' }}
                className="flex flex-col items-center text-center group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <div className="text-sm font-bold text-gray-400 dark:text-gray-500 mb-2 group-hover:text-[#B2F142] transition-colors duration-300">
                  {step.number}
                </div>

                <div className="w-12 h-12 mb-3 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-[#B2F142] group-hover:bg-opacity-10 transition-all duration-300">
                  <step.icon
                    className="w-6 h-6"
                    style={{ color: step.color }}
                  />
                </div>

                <h3 className="text-lg font-semibold mb-2 text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-48">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mb-16 flex justify-center"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.02, color: '#B2F142' }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-[#B2F142] text-[#262626] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
            style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', letterSpacing: '0.5px', boxShadow: '0 4px 16px 0 rgba(178,241,66,0.25)' }}
          >
            See in My Projects ↓
          </motion.button>
        </motion.div>
      </motion.div>

      <div className="projects-section">
        <motion.h2
          className="text-4xl font-bold mb-3 text-[#262626] dark:text-white"
          style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Design Projects
        </motion.h2>

        <div className="w-24 h-1 mx-auto bg-[#B2F142] mb-8 rounded-full"></div>

        {filteredProjects.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-lg">No projects found.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                onClick={() => navigate(`/projects/${project.id}`)}
                whileHover={{ scale: 1.02, y: -8 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-white dark:bg-[#2A2A2C] rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer transition-all duration-500 border border-gray-100 dark:border-gray-700 relative backdrop-blur-sm"
              >
                {['29', '100', '1', '10', '4', '5', '7', '8'].includes(project.id) && (
                  <div className="absolute top-4 right-4 z-20">
                    <div className="px-4 py-2 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] font-bold text-sm rounded-full shadow-lg backdrop-blur-sm border border-white/20">
                      Try It
                    </div>
                  </div>
                )}

                <div className="relative overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-12 h-12 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-6 h-6 text-[#262626] dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 text-left">
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-semibold rounded-full">
                      {project.projectType}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" style={{ fontFamily: 'Poppins' }}>
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </section>
  );
};

export default ProjectsPage;
