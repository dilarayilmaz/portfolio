import React, { useEffect, useState, useRef } from 'react';
import { ScrollMenu } from 'react-horizontal-scrolling-menu';
import { FaArrowLeft, FaArrowRight, FaCode, FaPalette, FaMobile, FaExternalLinkAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import projectsData from '../data/projects';
import 'react-horizontal-scrolling-menu/dist/styles.css';
import { motion } from 'framer-motion';
import { getOptimizedImageUrl } from '../utils/imageOptimization';

const Projects = () => {
  const navigate = useNavigate();
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [selectedRole, setSelectedRole] = useState('ui-ux-designer');
  const scrollMenuRef = useRef(null);

  const roles = [
    { id: 'ui-ux-designer', title: 'UI/UX Design', icon: <FaPalette /> },
    { id: 'ui-ux-developer', title: 'UI/UX Development', icon: <FaCode /> }
  ];

  const filteredProjects = projectsData.filter(project => project.role === selectedRole);

  useEffect(() => {
    const interval = setInterval(() => {
      if (filteredProjects.length > 0) {
        setVisibleIndex((prevIndex) => (prevIndex + 1) % filteredProjects.length);
        scrollMenuRef.current?.scrollToItem(filteredProjects[(visibleIndex + 1) % filteredProjects.length].id, 'smooth', 'center');
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [visibleIndex, filteredProjects]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'UI/UX Design':
        return <FaPalette className="text-purple-500" />;
      case 'Development':
        return <FaCode className="text-blue-500" />;
      default:
        return <FaCode className="text-gray-500" />;
    }
  };

  const handleScrollPrev = () => {
    scrollMenuRef.current?.scrollPrev();
  };
  const handleScrollNext = () => {
    scrollMenuRef.current?.scrollNext();
  };

  return (
    <section id="projects" className="relative py-20 px-6 bg-white dark:bg-[#1C1C1E] text-center transition-colors duration-500">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#B2F142]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#B287FD]/5 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div className="absolute top-10 left-10 text-[#B2F142] text-6xl opacity-20 pointer-events-none">✦</div>
      <div className="absolute bottom-10 right-10 text-[#B287FD] text-6xl opacity-20 pointer-events-none">✦</div>

      <h2 className="text-4xl md:text-5xl font-bold mb-8 text-[#262626] dark:text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
        My Projects
      </h2>

      <div className="flex justify-center mb-12">
        <div className="flex flex-wrap gap-3 bg-white/30 dark:bg-[#2C2C2E]/30 rounded-full p-3 backdrop-blur-sm">
          {roles.map(role => (
            <button
              key={role.id}
              onClick={() => {
                setSelectedRole(role.id);
                setVisibleIndex(0);
              }}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${selectedRole === role.id
                ? 'bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] shadow-lg scale-105'
                : 'text-[#262626] dark:text-white hover:bg-white/40 hover:scale-105 backdrop-blur-sm'
                }`}
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {role.icon}
              {role.title}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center mb-8 gap-4">
        <button
          onClick={handleScrollPrev}
          className="z-50 w-12 h-12 flex items-center justify-center rounded-full bg-[#B2F142] text-black hover:bg-[#A0E034] shadow-lg transition-all duration-300"
          aria-label="Scroll Left"
        >
          <FaArrowLeft size={22} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <ScrollMenu
            ref={scrollMenuRef}
            wrapperClassName="no-scrollbar"
            scrollContainerClassName="gap-6 px-4 md:px-0"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                itemID={project.id}
                onClick={() => navigate(`/projects/${project.id}`)}
                className="relative bg-white/80 dark:bg-[#2C2C2E]/80 border border-gray-200/50 dark:border-[#3A3A3C]/50 rounded-2xl shadow-xl overflow-hidden mx-3 flex-shrink-0 cursor-pointer backdrop-blur-sm group"
                style={{ width: '400px', height: '480px' }}
                whileHover={{ y: -12, scale: 1.04, boxShadow: '0 8px 32px 0 rgba(31,38,135,0.10)' }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >


                <div className="relative overflow-hidden">
                  <img
                    src={getOptimizedImageUrl(project.imageUrl, 800)}
                    alt={project.title}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/95 dark:bg-[#2C2C2E]/95 px-3 py-2 rounded-full backdrop-blur-sm pointer-events-none">
                    {getCategoryIcon(project.category)}
                    <span className="text-xs font-semibold text-[#262626] dark:text-white">
                      {project.projectType}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-[#B2F142] p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none">
                    <FaExternalLinkAlt className="text-[#262626] text-sm" />
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between h-[calc(100%-224px)]">
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-[#262626] dark:text-white group-hover:text-[#B2F142] transition-colors duration-300" style={{ fontFamily: 'Poppins' }}>
                      {project.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-semibold">Technologies:</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-[#B2F142]/20 text-[#262626] dark:text-white text-xs rounded-full font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-3 py-1 bg-gray-200/50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs rounded-full font-medium">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </ScrollMenu>
        </div>
        <button
          onClick={handleScrollNext}
          className="z-50 w-12 h-12 flex items-center justify-center rounded-full bg-[#B2F142] text-black hover:bg-[#A0E034] shadow-lg transition-all duration-300"
          aria-label="Scroll Right"
        >
          <FaArrowRight size={22} />
        </button>
      </div>

      <div className="flex justify-center mt-6 space-x-2">
        {filteredProjects.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setVisibleIndex(index);
              scrollMenuRef.current?.scrollToItem(filteredProjects[index].id, 'smooth', 'center');
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === visibleIndex
              ? 'bg-[#B2F142] scale-125'
              : 'bg-gray-400 dark:bg-gray-600 hover:bg-gray-500 dark:hover:bg-gray-500'
              }`}
          />
        ))}
      </div>

      <button
        className="mt-10 px-8 py-4 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
        onClick={() => navigate('/projects')}
      >
        See All Projects
      </button>
    </section>
  );
};

export default Projects;
