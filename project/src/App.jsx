import { ThemeProvider, createTheme, CssBaseline, Box, Fab } from '@mui/material';
import { useState } from 'react';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { motion } from 'framer-motion';

import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import InputSection from './components/InputSection';
import OutputSection from './components/OutputSection';
import AnalysisSection from './components/AnalysisSection';
import PipelineSection from './components/PipelineSection';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#38bdf8',
      },
      secondary: {
        main: '#a855f7',
      },
      success: {
        main: '#22c55e',
      },
      background: {
        default: darkMode ? '#0f172a' : '#f8fafc',
        paper: darkMode ? '#1e293b' : '#ffffff',
      },
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    },
  });

  const handleQuickRun = () => {
    const generateButton = document.querySelector('button[aria-label="generate"]');
    if (generateButton) {
      generateButton.click();
    } else {
      document.getElementById('input')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: darkMode
            ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)'
            : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f8fafc 100%)',
        }}
      >
        <Navigation />
        <HeroSection />
        <InputSection />
        <OutputSection />
        <AnalysisSection />
        <PipelineSection />
        <Footer />

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
          }}
        >
          <Fab
            color="primary"
            aria-label="quick-run"
            onClick={handleQuickRun}
            sx={{
              background: 'linear-gradient(45deg, #22c55e, #16a34a)',
              boxShadow: '0 0 30px rgba(34, 197, 94, 0.5)',
              '&:hover': {
                background: 'linear-gradient(45deg, #16a34a, #22c55e)',
                boxShadow: '0 0 40px rgba(34, 197, 94, 0.8)',
              },
              mr: 1,
              mb: 8,
            }}
          >
            <PlayArrowIcon />
          </Fab>
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
          }}
        >
          <Fab
            color="secondary"
            aria-label="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            sx={{
              boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)',
              '&:hover': {
                boxShadow: '0 0 40px rgba(168, 85, 247, 0.8)',
              },
            }}
          >
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </Fab>
        </motion.div>
      </Box>
    </ThemeProvider>
  );
}

export default App;
