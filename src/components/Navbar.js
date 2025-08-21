import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Button, Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BsSun, BsMoon } from 'react-icons/bs';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Designs', path: '/projects' },
  { label: 'Live Examples', path: '/live-examples' },
  { label: 'About Me', path: '/about-me' },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleHomeClick = () => {
    if (location.pathname === '/') {
      const hero = document.querySelector('#hero-section');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      navigate('/');
    }
    setMobileOpen(false);
  };

  const handleContactClick = () => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToContact: true } });
    } else {
      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileOpen(false);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <List sx={{ backgroundColor: '#262626', height: '100vh', color: '#EAE1FF' }}>
      {navItems.map((item) => (
        item.label === 'Home' ? (
          <ListItem
            button
            key={item.label}
            onClick={handleHomeClick}
            selected={location.pathname === item.path}
          >
            <ListItemText primary={item.label} />
          </ListItem>
        ) : (
          <ListItem
            button
            key={item.label}
            component={Link}
            to={item.path}
            onClick={() => setMobileOpen(false)}
            selected={location.pathname === item.path}
          >
            <ListItemText primary={item.label} />
          </ListItem>
        )
      ))}
      <ListItem button sx={{ mt: 2, justifyContent: 'center' }} onClick={handleContactClick}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#B2F142",
            color: "#262626",
            fontWeight: "600",
            "&:hover": { backgroundColor: "#A0E034" },
            borderRadius: "20px",
            width: "80%",
          }}
        >
          Contact
        </Button>
      </ListItem>
      <ListItem sx={{ justifyContent: 'center', mt: 2 }}>
        <Button
          onClick={() => setDarkMode(!darkMode)}
          sx={{
            backgroundColor: darkMode ? "#B2F142" : "#FAFAF5",
            color: darkMode ? "#262626" : "#262626",
            borderRadius: "50%",
            minWidth: "40px",
            height: "40px",
            padding: 0,
          }}
        >
          {darkMode ? <BsSun /> : <BsMoon />}
        </Button>
      </ListItem>
    </List>
  );

  return (
    <>
      <AppBar position="fixed" color="primary" elevation={0} className="backdrop-blur-md transition" sx={{ zIndex: 1200, boxShadow: darkMode ? '0 8px 32px 0 rgba(31,38,135,0.10)' : '0 2px 12px 0 rgba(200,200,200,0.10)', background: darkMode ? 'rgba(38,38,38,0.95)' : 'rgba(255,255,255,0.85)', borderBottom: darkMode ? '1px solid #232323' : '1px solid #E0E0E0' }} style={{ top: 0, left: 0, width: '100%', zIndex: 1200, pointerEvents: 'auto' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', color: darkMode ? '#EAE1FF' : '#232323' }}>
            Dilara's Portfolio
          </Typography>
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 2 }}>
            {navItems.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.08, boxShadow: '0 4px 24px 0 rgba(178,241,66,0.10)' }}
                whileTap={{ scale: 0.96 }}
                style={{ borderRadius: 8 }}
              >
                <Button
                  onClick={item.label === 'Home' ? handleHomeClick : undefined}
                  component={item.label !== 'Home' ? Link : undefined}
                  to={item.label !== 'Home' ? item.path : undefined}
                  sx={{
                    color: darkMode ? '#EAE1FF' : '#232323',
                    '&:hover': { color: '#B2F142' },
                    fontWeight: location.pathname === item.path ? 'bold' : 'normal',
                    borderBottom: location.pathname === item.path ? '2px solid #B2F142' : 'none',
                    borderRadius: 0,
                    background: 'none',
                    boxShadow: 'none',
                  }}
                >
                  {item.label}
                </Button>
              </motion.div>
            ))}
            <motion.div whileHover={{ scale: 1.07, boxShadow: '0 4px 24px 0 rgba(178,241,66,0.10)' }} whileTap={{ scale: 0.95 }} style={{ borderRadius: 20 }}>
              <Button
                variant="contained"
                sx={{
                  ml: 2,
                  backgroundColor: "#B2F142",
                  color: "#232323",
                  fontWeight: "600",
                  "&:hover": { backgroundColor: "#A0E034" },
                  borderRadius: "20px",
                  boxShadow: '0 4px 24px 0 rgba(178,241,66,0.10)',
                }}
                onClick={handleContactClick}
              >
                Contact
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }} style={{ borderRadius: 20 }}>
              <Button
                onClick={() => setDarkMode(!darkMode)}
                sx={{
                  ml: 2,
                  backgroundColor: darkMode ? "#B2F142" : "#232323",
                  color: darkMode ? "#232323" : "#F5F5F5",
                  borderRadius: "50%",
                  minWidth: "40px",
                  height: "40px",
                  padding: 0,
                }}
              >
                {darkMode ? <BsSun /> : <BsMoon />}
              </Button>
            </motion.div>
          </Box>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ ml: 1, display: { xs: 'block', sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ display: { xs: 'block', sm: 'none' } }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
