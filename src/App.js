import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import Navbar from './components/Navbar';
import ProjectsPage from './pages/ProjectsPage';
import AboutMe from './components/AboutMe';
import HeroSection from './components/HeroSection';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ContactMe from './components/ContactMe';
import ProjectDetail from './pages/ProjectDetail';


function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutMe detailed={false} />  {/* Anasayfada kısaltılmış */}
      <Skills />
      <Projects />
      <ContactMe />
    </>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about-me" element={<AboutMe detailed={true} />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />

        </Routes>
      </ThemeProvider>
    </Router>
  );
}

export default App;
