import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutMe from '../components/AboutMe';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import ContactMe from '../components/ContactMe';

const HomePage = () => (
    <>
        <HeroSection />
        <AboutMe detailed={false} />
        <Skills />
        <Projects />
        <ContactMe />
    </>
);

export default HomePage; 