import { useParams, useNavigate } from 'react-router-dom';
import projectsData from '../data/projects';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiTrendingUp } from 'react-icons/fi';
import { getOptimizedImageUrl } from '../utils/imageOptimization';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="text-center py-20 bg-white dark:bg-[#1C1C1E] transition-colors duration-500">
        <h1 className="text-3xl font-bold mb-4 text-[#262626] dark:text-white">Project Not Found</h1>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-black font-bold rounded-full hover:shadow-lg hover:shadow-[#B2F142]/25 transition-all duration-300"
        >
          Go Back
        </button>
      </div>
    );
  }

  const projectColors = project.colors || [
    { name: 'Primary Blue', hex: '#0EA5E9' },
    { name: 'Success Green', hex: '#10B981' },
    { name: 'Warning Orange', hex: '#F59E0B' },
    { name: 'Error Red', hex: '#EF4444' }
  ];

  const projectTypography = project.typography || {
    primary: 'Inter',
    secondary: 'Poppins',
    sizes: [
      { size: '12px', text: 'Sample text' },
      { size: '14px', text: 'Sample text' },
      { size: '16px', text: 'Sample text' },
      { size: '18px', text: 'Sample text' },
      { size: '24px', text: 'Sample text' },
      { size: '32px', text: 'Sample text' }
    ]
  };

  const processSteps = [
    { number: '01', title: 'Research', description: 'User needs and market analysis' },
    { number: '02', title: 'Concept', description: 'Wireframe and prototype creation' },
    { number: '03', title: 'Design', description: 'UI/UX design and user testing' },
    { number: '04', title: 'Development', description: 'Final design and implementation' }
  ];

  return (
    <section className="py-20 px-6 bg-white dark:bg-[#1C1C1E] text-center transition-colors duration-500">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-left mb-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-[#B2F142] transition-colors duration-300"
        >
          <FiArrowLeft className="w-5 h-5" />
          <span className="text-sm">← Back to Design Projects</span>
        </button>
      </motion.div>

      {/* Hero  */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <motion.h1
          className="text-5xl md:text-6xl font-bold mb-6 text-[#262626] dark:text-white"
          style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
        >
          {project.title}
        </motion.h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-4xl mx-auto">
          {project.description || 'Modern user experience design. Design approach focused on trust and ease of use.'}
        </p>

        {/* Project DEtails */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-6 rounded bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="text-gray-500 dark:text-gray-400 text-sm">Role</span>
            </div>
            <p className="text-lg font-semibold text-[#262626] dark:text-white">
              {project.role === 'ui-ux-designer' ? 'UI/UX Designer' : 'UI/UX Developer'}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-6 rounded bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-gray-500 dark:text-gray-400 text-sm">Duration</span>
            </div>
            <p className="text-lg font-semibold text-[#262626] dark:text-white">
              {project.duration || '3 months'}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-6 rounded bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-gray-500 dark:text-gray-400 text-sm">Tools</span>
            </div>
            <p className="text-lg font-semibold text-[#262626] dark:text-white">
              {project.technologies?.join(', ') || 'Figma, Adobe XD'}
            </p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Problem */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <h2 className="text-2xl font-bold mb-4 text-[#262626] dark:text-white">Problem</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {project.problem || 'A modern mobile application design was needed for users to perform financial transactions securely and easily.'}
            </p>
          </motion.div>

          {/* Solution */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <h2 className="text-2xl font-bold mb-4 text-[#262626] dark:text-white">Solution Approach</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {project.details || 'I optimized the user experience with a minimalist design language, a trustworthy color palette, and intuitive navigation.'}
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Logo, Color Palette, Typography */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-6 rounded bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">L</span>
                </div>
                <h2 className="text-2xl font-bold text-[#262626] dark:text-white">Logo</h2>
              </div>
              <div className="h-32 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center border border-gray-200 dark:border-gray-700">
                {project.logo ? (
                  <img
                    src={getOptimizedImageUrl(project.logo, 200)}
                    alt={`${project.title} Logo`}
                    className="max-h-20 max-w-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Logo placeholder for {project.title}</p>
                )}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-6 rounded bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
                <h2 className="text-2xl font-bold text-[#262626] dark:text-white">Color Palette</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {projectColors.map((color, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full shadow-lg flex-shrink-0"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-[#262626] dark:text-white">{color.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{color.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
              {project.colorDescription && (
                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-700 dark:text-gray-300 italic text-left">
                    "{project.colorDescription}"
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <h2 className="text-2xl font-bold text-[#262626] dark:text-white">Typography</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-semibold mb-3 text-[#262626] dark:text-white text-lg">Primary Font</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">{projectTypography.primary} - For main headings and texts</p>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-[#262626] dark:text-white text-lg">Secondary Font</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">{projectTypography.secondary} - For emphasis and special texts</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-[#262626] dark:text-white text-lg">Font Sizes</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {projectTypography.sizes
                  .sort((a, b) => {
                    const sizeA = parseInt(a.size);
                    const sizeB = parseInt(b.size);
                    return sizeB - sizeA;
                  })
                  .map((size, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-mono bg-white dark:bg-gray-700 px-2 py-1 rounded">
                          {size.size}
                        </span>
                      </div>
                      <div className="text-left">
                        <span
                          className="text-gray-700 dark:text-gray-300 font-medium block mb-1"
                          style={{ fontSize: size.size }}
                        >
                          {size.text}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-[#262626] dark:text-white">Design Visuals</h2>
        <p className="text-gray-700 dark:text-gray-300 text-center mb-12">Wireframes and final designs created during the project process.</p>

        <div className="relative max-w-4xl mx-auto mb-8">
          {project.images.length > 1 && (
            <button
              onClick={() => setSelectedImage(selectedImage === 0 ? project.images.length - 1 : selectedImage - 1)}
              className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 z-10 backdrop-blur-sm"
            >
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {project.images.length > 1 && (
            <button
              onClick={() => setSelectedImage(selectedImage === project.images.length - 1 ? 0 : selectedImage + 1)}
              className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 z-10 backdrop-blur-sm"
            >
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <motion.img
            src={getOptimizedImageUrl(project.images[selectedImage], 1200)}
            alt={project.title}
            className="w-full rounded-2xl shadow-xl"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
          />
        </div>

        {project.images.length > 1 && (
          <div className="flex justify-center gap-4 flex-wrap">
            {project.images.map((image, index) => (
              <motion.button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${selectedImage === index
                  ? 'border-[#B2F142] shadow-lg shadow-[#B2F142]/25'
                  : 'border-gray-300 dark:border-gray-600 hover:border-[#B2F142]'
                  }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={getOptimizedImageUrl(image, 200)}
                  alt={`${project.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.button>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-4 text-[#262626] dark:text-white">Design Process</h2>
        <p className="text-gray-700 dark:text-gray-300 text-center mb-12">The design methodology followed in this project.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white dark:bg-[#2A2A2C] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 text-center"
            >
              <div className="text-3xl font-bold text-[#B2F142] mb-3">{step.number}</div>
              <h3 className="text-lg font-semibold mb-2 text-[#262626] dark:text-white">{step.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="max-w-6xl mx-auto text-center"
      >
        {project.demoUrl && (
          <motion.a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-black font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg"
            style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', boxShadow: '0 8px 32px 0 rgba(178,241,66,0.25)' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Prototype
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.a>
        )}
      </motion.div>
    </section>
  );
};

export default ProjectDetail;
