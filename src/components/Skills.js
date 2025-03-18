import React from 'react';
import { FaFigma } from "react-icons/fa6";
import { SiAdobexd } from "react-icons/si";
import { FaReact } from "react-icons/fa";

const Skills = () => {
  const skills = [
    { id: 1, name: 'Figma', icon: <FaFigma size={40} className="text-[#F24E1E]" /> },
    { id: 2, name: 'Adobe XD', icon: <SiAdobexd size={40} className="text-[#FF61F6]" /> },
    { id: 4, name: 'React', icon: <FaReact size={40} className="text-[#61DAFB]" /> },
  ];

  return (
    <section className="py-20 px-6 bg-[#FAFAF5] text-center">
      <h2 className="text-4xl font-bold mb-12" style={{ fontFamily: 'DynaPuff, cursive' }}>Yetenekler</h2>
      <div className="flex justify-center flex-wrap gap-10">
        {skills.map(skill => (
          <div key={skill.id} className="flex flex-col items-center">
            <div className="p-4 rounded-full bg-white shadow-lg hover:scale-110 transition-transform duration-300">
              {skill.icon}
            </div>
            <p className="mt-4 text-lg font-semibold" style={{ fontFamily: 'Poppins' }}>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
