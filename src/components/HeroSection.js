import React from 'react';
import { motion } from 'framer-motion';

const stars = [
    { id: 1, src: '/star1.svg',style: { top: '50%', left: '65%', width: '400px', height: '400px' } },
  { id: 2, src: '/star2.svg', style: { top: '10%', left: '75%', width: '150px', height: '150px' } },
  { id: 4, src: '/star2.svg', style: { top: '60%', left: '5%', width: '200px', height: '200px' }},
];

const HeroSection = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center h-screen bg-[#FAFAF5] overflow-hidden px-4">

      {/* Pembe Arka Plan Dalga */}
      <img src="/pink-wave.svg" alt="Pembe Dalga" className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none z-0" />

      {/* Serpiştirilmiş Yıldızlar */}
      {stars.map(star => (
        <motion.img
          key={star.id}
          src={star.src}
          alt={`Yıldız ${star.id}`}
          className={`absolute ${star.className} z-10`}
          style={star.style}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        />
      ))}

      {/* Sol İçerik */}
      <div className="flex flex-col items-start text-left z-10">
        <motion.h1
          className="text-[70px] md:text-[90px] font-bold leading-tight text-blue-500"
          style={{ fontFamily: 'DynaPuff, cursive' }}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          DILARA <br /> YILMAZ
        </motion.h1>

        <motion.p
          className="text-xl text-[#262626] font-extrabold mt-4"
          style={{ fontFamily: 'DynaPuff, cursive' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          UI/UX DESIGNER
        </motion.p>

        {/* Eylem Çağrısı */}
        <motion.button
          className="mt-8 px-8 py-3 bg-[#B2F142] text-[#262626] font-bold rounded-full shadow-lg hover:bg-[#A0E034]"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          View My Work
        </motion.button>
      </div>

      {/* Avatar */}
      <motion.div
        className="mt-8 md:mt-0 md:ml-12 z-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <img src="/avatar.png" alt="Dilara'nın Avatarı" className="w-48 md:w-64" />
      </motion.div>

    </section>
  );
};

export default HeroSection;
