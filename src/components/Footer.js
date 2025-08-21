import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import InstagramQR from './instagram-qr.png';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#1C1C1E] text-center py-10 transition-colors duration-500">
      <div className="flex justify-center mb-4">
        <img
          src={InstagramQR}
          alt="Instagram QR"
          className="w-32 h-32 object-contain rounded-md"
        />
      </div>
      <br />    <br />
      <div className="flex justify-center gap-6 mb-6">
        <a href="https://www.linkedin.com/in/dilara-yilmaz-6148b3133/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="text-[#262626] dark:text-white hover:text-[#B2F142] text-2xl transition" />
        </a>
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
          <FaGithub className="text-[#262626] dark:text-white hover:text-[#B2F142] text-2xl transition" />
        </a>
        <a href="https://www.instagram.com/dlsyilmaz/" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="text-[#262626] dark:text-white hover:text-[#B2F142] text-2xl transition" />
        </a>

      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm">
        © {new Date().getFullYear()} Dilara Yılmaz. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
