import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Button, Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom'; // Bunu ekle!

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About Me', path: '/about-me' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <List sx={{ backgroundColor: '#262626', height: '100vh', color: '#EAE1FF' }}>
      {navItems.map((item) => (
        <ListItem button key={item.label} component={Link} to={item.path} onClick={handleDrawerToggle}>
          <ListItemText primary={item.label} />
        </ListItem>
      ))}

      <ListItem button sx={{ mt: 2, justifyContent: 'center' }}>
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
    </List>
  );

  return (
    <>
      <AppBar position="static" color="primary" elevation={4}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dilara's Portfolio
          </Typography>

          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 2 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  color: '#EAE1FF',
                  '&:hover': { color: '#B2F142' },
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              variant="contained"
              sx={{
                ml: 2,
                backgroundColor: "#B2F142",
                color: "#262626",
                fontWeight: "600",
                "&:hover": { backgroundColor: "#A0E034" },
                borderRadius: "20px",
              }}
            >
              Contact
            </Button>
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
