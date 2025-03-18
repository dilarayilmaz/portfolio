// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#262626', // Navbar background
      contrastText: '#EAE1FF', // Text color
    },
    secondary: {
      main: '#B287FD', // Secondary color
    },
    highlight: {
      main: '#B2F142', // Highlight
    },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
});

export default theme;
