import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

const ParticleBackground = () => {
  const particles = Array.from({ length: 30 }, (_, i) => i);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {particles.map((i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            borderRadius: '50%',
            background: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#22c55e' : '#a855f7',
            boxShadow: `0 0 ${Math.random() * 20 + 10}px currentColor`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </Box>
  );
};

const QuantumAtom = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 300,
        height: 300,
        opacity: 0.1,
      }}
    >
      {[0, 60, 120].map((rotation) => (
        <motion.div
          key={rotation}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            border: '2px solid #38bdf8',
            borderRadius: '50%',
            transform: `rotateY(${rotation}deg)`,
          }}
          animate={{
            rotateZ: 360,
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #38bdf8, #0ea5e9)',
          boxShadow: '0 0 30px #38bdf8',
        }}
      />
    </Box>
  );
};

export default function HeroSection() {
  const scrollToInput = () => {
    document.getElementById('input')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        overflow: 'hidden',
      }}
    >
      <ParticleBackground />
      <QuantumAtom />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 800,
              textAlign: 'center',
              mb: 2,
              background: 'linear-gradient(45deg, #38bdf8, #22c55e, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 80px rgba(56, 189, 248, 0.3)',
            }}
          >
            Quantum Assisted
            <br />
            LLVM IR Generation
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Typography
            variant="h5"
            sx={{
              textAlign: 'center',
              color: '#94a3b8',
              mb: 4,
              fontWeight: 300,
            }}
          >
            Hybrid Compilation for Classical + Quantum Pipelines
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Button
            variant="contained"
            size="large"
            startIcon={<PlayArrowIcon />}
            onClick={scrollToInput}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 600,
              background: 'linear-gradient(45deg, #38bdf8, #0ea5e9)',
              boxShadow: '0 0 30px rgba(56, 189, 248, 0.5)',
              '&:hover': {
                background: 'linear-gradient(45deg, #0ea5e9, #38bdf8)',
                boxShadow: '0 0 40px rgba(56, 189, 248, 0.8)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Start Experiment
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
}
