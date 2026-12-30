import { createTheme } from '@mui/material/styles';

// Shared MUI theme: blue for admin, teal for driver accents.
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1D4ED8', // Deep slate-blue for Admin
    },
    secondary: {
      main: '#0F766E', // Dispatch teal for Driver
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          // Keep button labels as written instead of uppercase.
          textTransform: 'none',
        },
      },
    },
  },
});
