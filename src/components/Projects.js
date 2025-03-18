import React, { useEffect, useState, useRef } from 'react';
import { ScrollMenu, VisibilityContext } from 'react-horizontal-scrolling-menu';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import projectsData from '../data/projects';
import 'react-horizontal-scrolling-menu/dist/styles.css';

const Projects = () => {
  const navigate = useNavigate();
  const [visibleIndex, setVisibleIndex] = useState(0);
  const scrollMenuRef = useRef(null);

  // Auto-scroll effect:
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
      scrollMenuRef.current?.scrollToItem(projectsData[(visibleIndex + 1) % projectsData.length].id, 'smooth', 'center');
    }, 3000); // 3 saniyede bir kayar
    return () => clearInterval(interval);
  }, [visibleIndex]);

  return (
    <section className="py-20 px-6 bg-white text-center">
      <h2 className="text-4xl font-bold mb-12" style={{ fontFamily: 'DynaPuff, cursive' }}>My Projects</h2>

      <ScrollMenu
        LeftArrow={LeftArrow}
        RightArrow={RightArrow}
        ref={scrollMenuRef}
      >
        {projectsData.map((project) => (
          <div
            key={project.id}
            itemID={project.id} 
            onClick={() => navigate(`/projects/${project.id}`)}

            className="bg-[#FAFAF5] rounded-lg shadow-lg overflow-hidden mx-2 flex-shrink-0"
            style={{ width: '300px', height: '400px' }}
          >
            <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-6 flex flex-col justify-between h-[calc(100%-192px)]">
              <div>
                <h3 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'Poppins' }}>{project.title}</h3>
                <p className="text-gray-700">{project.description}</p>
              </div>
            </div>
          </div>
        ))}
      </ScrollMenu>

      {/* Dots */}
      <div className="flex justify-center mt-4 space-x-2">
        {projectsData.map((_, index) => (
          <span
            key={index}
            className={`w-3 h-3 rounded-full ${index === visibleIndex ? 'bg-[#B2F142]' : 'bg-gray-300'}`}
          />
        ))}
      </div>

      <button
        className="mt-8 px-8 py-3 bg-[#B2F142] text-[#262626] font-bold rounded-full shadow-lg hover:bg-[#A0E034]"
        style={{ fontFamily: 'DynaPuff, cursive' }}
        onClick={() => navigate('/projects')}
      >
        See All Projects
      </button>
    </section>
  );
};

function LeftArrow() {
  const { isFirstItemVisible, scrollPrev } = React.useContext(VisibilityContext);
  return (
    <button
      disabled={isFirstItemVisible}
      onClick={() => scrollPrev()}
      className="p-2 m-2 bg-gray-200 rounded-full hover:bg-gray-300"
    >
      <FaArrowLeft />
    </button>
  );
}

function RightArrow() {
  const { isLastItemVisible, scrollNext } = React.useContext(VisibilityContext);
  return (
    <button
      disabled={isLastItemVisible}
      onClick={() => scrollNext()}
      className="p-2 m-2 bg-gray-200 rounded-full hover:bg-gray-300"
    >
      <FaArrowRight />
    </button>
  );
}

export default Projects;
