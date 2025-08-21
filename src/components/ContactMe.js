import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaDownload, FaPhone, FaPaperPlane } from 'react-icons/fa';

const ContactMe = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);

      const response = await fetch('/contact.php', {
        method: 'POST',
        body: formDataToSend
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: result.success });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: result.error });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-[#262626] dark:text-white w-5 h-5" />,
      label: 'Email',
      value: 'Dilara Yilmaz',
      link: 'mailto:dilaradilara39@gmail.com'
    },
    {
      icon: <FaLinkedin className="text-[#262626] dark:text-white w-5 h-5" />,
      label: 'LinkedIn',
      value: 'Dilara Yilmaz',
      link: 'https://www.linkedin.com/in/dilara-yilmaz-6148b3133/'
    },
    {
      icon: <FaGithub className="text-[#262626] dark:text-white w-5 h-5" />,
      label: 'GitHub',
      value: 'Dilara Yilmaz',
      link: 'https://github.com/dilarayilmaz'
    },
    {
      icon: <FaPhone className="text-[#262626] dark:text-white w-5 h-5" />,
      label: 'Phone',
      value: '+90 533 847 4361',
      link: 'tel:+905338474361'
    }
  ];

  return (
    <section id="contact" className="relative py-20 px-6 bg-white dark:bg-[#1C1C1E] text-center transition-colors duration-500 overflow-hidden">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-[#B2F142]/10 via-[#B287FD]/5 to-[#B2F142]/10 dark:from-[#B2F142]/15 dark:via-[#B287FD]/10 dark:to-[#B2F142]/15 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-[#B287FD]/10 via-[#B2F142]/5 to-[#B287FD]/10 dark:from-[#B287FD]/15 dark:via-[#B2F142]/10 dark:to-[#B287FD]/15 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-[#B2F142] to-[#B287FD] dark:from-[#B2F142] dark:to-[#B287FD] rounded-full"
            style={{
              left: `${15 + i * 12}%`,
              top: `${20 + i * 8}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}
      </div>
      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-6 text-[#262626] dark:text-white"
        style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Let's Connect
      </motion.h2>

      <motion.p
        className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        I'm always open to discussing new opportunities, interesting projects, or just having a chat about design and development. Feel free to reach out!
      </motion.p>

      <motion.div
        className="max-w-4xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <motion.a
              key={index}
              href={info.link}
              target={info.label === 'Email' || info.label === 'Phone' ? '_self' : '_blank'}
              rel={info.label === 'Email' || info.label === 'Phone' ? '' : 'noopener noreferrer'}
              className="bg-white/80 dark:bg-[#2C2C2E]/80 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-200/50 dark:border-[#3A3A3C]/50 backdrop-blur-sm hover:border-[#B2F142]/30 hover:shadow-[#B2F142]/20"
              whileHover={{
                y: -8,
                rotateY: 5,
                rotateX: 2,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="flex flex-col items-center space-y-3">
                <motion.div
                  className="text-2xl"
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2
                  }}
                >
                  {info.icon}
                </motion.div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold">
                    {info.label}
                  </p>
                  <p className="text-[#262626] dark:text-white font-medium">
                    {info.value}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="max-w-2xl mx-auto mb-12 bg-white/80 dark:bg-[#2C2C2E]/80 p-8 rounded-2xl shadow-lg border border-gray-200/50 dark:border-[#3A3A3C]/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <h3 className="text-2xl font-bold mb-4 text-[#262626] dark:text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
          Download My Resume
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Get a detailed overview of my experience, skills, and projects in my professional resume.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] font-bold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[#B2F142]/25 hover:shadow-[#B2F142]/40"
            style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
          >
            <FaDownload />
            Download CV
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border-2 border-[#B2F142] text-[#262626] dark:text-white font-bold rounded-full hover:bg-[#B2F142] hover:text-[#262626] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
          >
            View Online
          </a>
        </div>
      </motion.div>

      <motion.div
        className="max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <h3 className="text-2xl font-bold mb-6 text-[#262626] dark:text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
          Send Me a Message
        </h3>
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <motion.input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your Name"
            required
            className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/80 dark:bg-[#2C2C2E]/80 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#B2F142] focus:shadow-lg focus:shadow-[#B2F142]/20 transition-all duration-300 backdrop-blur-sm hover:border-[#B2F142]/50"
            whileFocus={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          />
          <motion.input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Your Email Address"
            required
            className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/80 dark:bg-[#2C2C2E]/80 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#B2F142] focus:shadow-lg focus:shadow-[#B2F142]/20 transition-all duration-300 backdrop-blur-sm hover:border-[#B2F142]/50"
            whileFocus={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          />
          <motion.input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder="Subject"
            required
            className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/80 dark:bg-[#2C2C2E]/80 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#B2F142] focus:shadow-lg focus:shadow-[#B2F142]/20 transition-all duration-300 backdrop-blur-sm hover:border-[#B2F142]/50"
            whileFocus={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          />
          <motion.textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Your Message"
            required
            className="w-full px-6 py-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/80 dark:bg-[#2C2C2E]/80 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#B2F142] focus:shadow-lg focus:shadow-[#B2F142]/20 transition-all duration-300 backdrop-blur-sm hover:border-[#B2F142]/50"
            rows="5"
            whileFocus={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
          ></motion.textarea>
          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-6 py-4 bg-gradient-to-r from-[#B2F142] to-[#A0E034] rounded-full text-black font-bold hover:shadow-lg hover:shadow-[#B2F142]/25 hover:shadow-[#B2F142]/40 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
            whileHover={{
              scale: isSubmitting ? 1 : 1.05,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
          >
            <motion.div
              animate={{
                x: [0, 5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <FaPaperPlane className="w-4 h-4" />
            </motion.div>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </motion.button>

          {submitStatus && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-4 p-4 rounded-lg text-center ${submitStatus.type === 'success'
                ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
                : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
                }`}
            >
              {submitStatus.message}
            </motion.div>
          )}
        </form>
      </motion.div>
    </section>
  );
};

export default ContactMe;
