// pages/ProjectDetail.jsx

import { useParams, useNavigate } from 'react-router-dom';
import projectsData from '../data/projects';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-[#B2F142] rounded-full"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <section className="py-20 px-6 bg-white text-center">
      <h1 className="text-5xl font-bold mb-8" style={{ fontFamily: 'DynaPuff, cursive' }}>
        {project.title}
      </h1>
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {project.images.map((img, index) => (
          <img key={index} src={img} alt="" className="w-80 h-48 object-cover rounded-lg shadow-md" />
        ))}
      </div>
      <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-8">{project.details}</p>
      <button
        onClick={() => navigate(-1)}
        className="px-8 py-3 bg-[#B2F142] text-[#262626] font-bold rounded-full"
      >
        Back to Projects
      </button>
    </section>
  );
};

export default ProjectDetail;
