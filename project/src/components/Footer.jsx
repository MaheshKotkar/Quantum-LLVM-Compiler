import { Box, Container, Typography, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SchoolIcon from '@mui/icons-material/School';

const GridBackground = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        opacity: 0.1,
      }}
    >
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)',
        }}
      />
    </Box>
  );
};

const QuantumWave = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '100px',
        overflow: 'hidden',
        opacity: 0.3,
      }}
    >
      <motion.div
        animate={{
          x: [0, -100],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          width: '200%',
          height: '100%',
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q150,0 300,50 T600,50 T900,50 T1200,50"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <path
            d="M0,50 Q150,100 300,50 T600,50 T900,50 T1200,50"
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
          />
        </svg>
      </motion.div>
    </Box>
  );
};

export default function Footer() {
  const socialLinks = [
    { icon: <GitHubIcon />, label: 'GitHub', href: '#' },
    { icon: <LinkedInIcon />, label: 'LinkedIn', href: '#' },
    { icon: <SchoolIcon />, label: 'ResearchGate', href: '#' },
  ];

  return (
    <Box
      id="about"
      sx={{
        position: 'relative',
        py: 6,
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        borderTop: '1px solid rgba(56, 189, 248, 0.2)',
        overflow: 'hidden',
      }}
    >
      <GridBackground />
      <QuantumWave />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h6"
            sx={{
              textAlign: 'center',
              color: '#e2e8f0',
              mb: 2,
              fontWeight: 600,
            }}
          >
            Quantum Assisted LLVM IR Generation
          </Typography>
          <Typography
            variant="body2"
            sx={{
              textAlign: 'center',
              color: '#94a3b8',
              mb: 3,
            }}
          >
            Developed for Quantum-Classical Hybrid Compilation Research
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: 2,
              mb: 3,
            }}
          >
            {socialLinks.map((link, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <IconButton
                  href={link.href}
                  aria-label={link.label}
                  sx={{
                    color: '#38bdf8',
                    background: 'rgba(56, 189, 248, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(56, 189, 248, 0.2)',
                    '&:hover': {
                      background: 'rgba(56, 189, 248, 0.2)',
                      boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)',
                    },
                  }}
                >
                  {link.icon}
                </IconButton>
              </motion.div>
            ))}
          </Box>

          <Typography
            variant="body2"
            sx={{
              textAlign: 'center',
              color: '#64748b',
              fontSize: '0.85rem',
            }}
          >
            © 2025 Quantum LLVM Project. All rights reserved.
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
}
