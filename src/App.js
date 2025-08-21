import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import Navbar from './components/Navbar';
import ProjectsPage from './pages/ProjectsPage';
import AboutMe from './components/AboutMe';
import Footer from './components/Footer';
import ProjectDetail from './pages/ProjectDetail';
import LiveExamplesPage from './pages/LiveExamplesPage';
import HomePage from './pages/HomePage';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <Router>
      <ThemeProvider theme={theme}>
        <AppWithScroll darkMode={darkMode} setDarkMode={setDarkMode} />
      </ThemeProvider>
    </Router>
  );
}

function AppWithScroll({ darkMode, setDarkMode }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state && location.state.scrollToContact) {
      setTimeout(() => {
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
        navigate(location.pathname, { replace: true, state: {} });
      }, 300);
    }
  }, [location, navigate]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="bg-white dark:bg-[#1C1C1E] text-black dark:text-white transition-colors duration-500" style={{ paddingTop: 64 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about-me" element={<AboutMe detailed={true} />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/live-examples" element={<LiveExamplesPage />} />
        </Routes>
        <Footer />
      </main>
    </div>
  );
}

export default App;
