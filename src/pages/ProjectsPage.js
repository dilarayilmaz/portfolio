import React, { useState } from 'react';
import projectsData from '../data/projects'; // doğru path
import { useNavigate } from 'react-router-dom';

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Web', 'App', 'Screens', 'UI elements'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter(project => project.category === selectedCategory);

  return (
    <section className="py-20 px-6 bg-white text-center">
      <h1 className="text-5xl font-bold mb-12" style={{ fontFamily: 'DynaPuff, cursive' }}>
        Tüm Projeler
      </h1>
      <div className="mb-8 flex justify-center space-x-4">
        {categories.map(category => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full font-semibold ${
              selectedCategory === category
                ? 'bg-[#B2F142] text-[#262626]'
                : 'bg-gray-200 text-gray-700'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map(project => (
          <div
            key={project.id}
            onClick={() => navigate(`/projects/${project.id}`)}

            className="bg-[#FAFAF5] rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'Poppins' }}>
                {project.title}
              </h3>
              <p className="text-gray-700">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
