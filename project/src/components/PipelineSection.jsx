import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  Collapse,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InputIcon from '@mui/icons-material/Input';
import CodeIcon from '@mui/icons-material/Code';
import MemoryIcon from '@mui/icons-material/Memory';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import TuneIcon from '@mui/icons-material/Tune';
import OutputIcon from '@mui/icons-material/Output';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const pipelineStages = [
  {
    title: 'Input Parameters',
    icon: <InputIcon />,
    color: '#38bdf8',
    description: 'Source code ingestion and configuration',
    details: [
      'Execution Code: Classical, Quantum, or Hybrid',
      'Quantum Configuration: Circuit parameters',
      'Optimization Target: Time, Space, or Energy',
    ],
  },
  {
    title: 'Classical Preprocessing',
    icon: <CodeIcon />,
    color: '#22c55e',
    description: 'Traditional compilation frontend',
    details: [
      'Lexical Analysis: Tokenization',
      'Syntax Analysis: Parse tree generation',
      'Semantic Analysis: Type checking',
      'AST Generation: Abstract syntax tree',
    ],
  },
  {
    title: 'Quantum Computation Layer',
    icon: <MemoryIcon />,
    color: '#a855f7',
    description: 'Quantum circuit preparation and evaluation',
    details: [
      'Circuit Preparation: Gate decomposition',
      'Error Propagation: Noise modeling',
      'Cloud Evaluation: QPU execution',
      'State Vector Simulation',
    ],
  },
  {
    title: 'Hybrid Processing',
    icon: <AutoFixHighIcon />,
    color: '#f59e0b',
    description: 'Quantum-classical integration',
    details: [
      'Bit Distribution: Classical-quantum partitioning',
      'QAOA/VQE: Variational algorithms',
      'Grover Search: Quantum speedup',
      'Entanglement Optimization',
    ],
  },
  {
    title: 'Optimization Passes',
    icon: <TuneIcon />,
    color: '#ec4899',
    description: 'Advanced optimization techniques',
    details: [
      'IR Builder: Intermediate representation',
      'Scheduler: Instruction ordering',
      'Backend Targets: Hardware-specific optimizations',
      'Dead Code Elimination',
    ],
  },
  {
    title: 'Optimized Output',
    icon: <OutputIcon />,
    color: '#10b981',
    description: 'Final code generation',
    details: [
      'LLVM IR: Optimized intermediate representation',
      'Implementation: Native code generation',
      'Instrumented Arguments: Profiling hooks',
      'Binary Output: Executable generation',
    ],
  },
];

function StageCard({ stage, index, expanded, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        sx={{
          p: 3,
          background: 'rgba(30, 41, 59, 0.5)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${stage.color}33`,
          borderRadius: 3,
          boxShadow: `0 0 30px ${stage.color}20`,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: `0 0 40px ${stage.color}40`,
            transform: 'translateX(8px)',
            borderColor: `${stage.color}66`,
          },
        }}
        onClick={() => onToggle(index)}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                color: stage.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 48,
                height: 48,
                borderRadius: 2,
                background: `${stage.color}20`,
                boxShadow: `0 0 20px ${stage.color}40`,
              }}
            >
              {stage.icon}
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: stage.color,
                  fontWeight: 700,
                  fontSize: '1.1rem',
                }}
              >
                {stage.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#94a3b8',
                  fontSize: '0.9rem',
                }}
              >
                {stage.description}
              </Typography>
            </Box>
          </Box>
          <IconButton
            sx={{
              color: stage.color,
              transform: expanded ? 'rotate(180deg)' : 'rotate(0)',
              transition: 'transform 0.3s ease',
            }}
          >
            <ExpandMoreIcon />
          </IconButton>
        </Box>

        <Collapse in={expanded}>
          <Box sx={{ mt: 3, pl: 8 }}>
            {stage.details.map((detail, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: stage.color,
                      boxShadow: `0 0 8px ${stage.color}`,
                    }}
                  />
                  <Typography
                    sx={{
                      color: '#cbd5e1',
                      fontSize: '0.9rem',
                    }}
                  >
                    {detail}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Collapse>
      </Card>
    </motion.div>
  );
}

export default function PipelineSection() {
  const [expanded, setExpanded] = useState(null);

  const handleToggle = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <Box
      id="pipeline"
      sx={{
        minHeight: '100vh',
        py: 8,
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      }}
    >
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h3"
            sx={{
              mb: 1,
              fontWeight: 700,
              textAlign: 'center',
              background: 'linear-gradient(45deg, #38bdf8, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Compilation Pipeline
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 6,
              textAlign: 'center',
              color: '#94a3b8',
            }}
          >
            Interactive visualization of the quantum-classical compilation process
          </Typography>
        </motion.div>

        <Box sx={{ position: 'relative' }}>
          {pipelineStages.map((stage, index) => (
            <Box key={index}>
              <StageCard
                stage={stage}
                index={index}
                expanded={expanded === index}
                onToggle={handleToggle}
              />

              {index < pipelineStages.length - 1 && (
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    my: 2,
                  }}
                >
                  <motion.div
                    animate={{
                      y: [0, 10, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <ArrowDownwardIcon
                      sx={{
                        color: '#38bdf8',
                        fontSize: 32,
                        filter: 'drop-shadow(0 0 8px #38bdf8)',
                      }}
                    />
                  </motion.div>
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
