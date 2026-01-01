import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  LinearProgress,
  Chip,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CodeIcon from '@mui/icons-material/Code';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import MemoryIcon from '@mui/icons-material/Memory';
import DeveloperBoardIcon from '@mui/icons-material/DeveloperBoard';
import FlashOnIcon from '@mui/icons-material/FlashOn';

const codeTemplates = {
  classical: `#include <stdio.h>

int main() {
    int sum = 0;
    for(int i = 0; i < 10; i++) {
        sum += i;
    }
    printf("Sum: %d\\n", sum);
    return 0;
}`,
  quantum: `from qiskit import QuantumCircuit

qc = QuantumCircuit(2, 2)
qc.h(0)
qc.cx(0, 1)
qc.measure([0, 1], [0, 1])`,
  assembly: `section .text
    global _start

_start:
    mov rax, 1
    mov rdi, 1
    mov rsi, message
    mov rdx, 13
    syscall`,
};

export default function InputSection() {
  const [inputTab, setInputTab] = useState(0);
  const [codeType, setCodeType] = useState('classical');
  const [code, setCode] = useState(codeTemplates.classical);
  const [optimizationLevel, setOptimizationLevel] = useState(true);
  const [entanglementAware, setEntanglementAware] = useState(true);
  const [hardwareCoDesign, setHardwareCoDesign] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState('');

  const stages = [
    'Preprocessing',
    'Hybrid Processing',
    'Optimization',
    'Done',
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    let stage = 0;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 25;
        if (newProgress <= 100) {
          setCurrentStage(stages[stage]);
          stage++;
          return newProgress;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsGenerating(false);
            setProgress(0);
            setCurrentStage('');
            document.getElementById('output')?.scrollIntoView({ behavior: 'smooth' });
          }, 500);
          return 100;
        }
      });
    }, 800);
  };

  const handleCodeTypeChange = (event) => {
    const type = event.target.value;
    setCodeType(type);
    setCode(codeTemplates[type]);
  };

  const getCodeIcon = () => {
    switch (codeType) {
      case 'quantum':
        return <MemoryIcon sx={{ color: '#a855f7' }} />;
      case 'assembly':
        return <DeveloperBoardIcon sx={{ color: '#22c55e' }} />;
      default:
        return <CodeIcon sx={{ color: '#38bdf8' }} />;
    }
  };

  return (
    <Box
      id="input"
      sx={{
        minHeight: '100vh',
        py: 8,
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
      }}
    >
      <Container maxWidth="lg">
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
              color: '#38bdf8',
            }}
          >
            Input Configuration
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              textAlign: 'center',
              color: '#94a3b8',
            }}
          >
            Configure your code and quantum parameters
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card
            sx={{
              p: 3,
              background: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(56, 189, 248, 0.2)',
              borderRadius: 3,
              boxShadow: '0 0 30px rgba(56, 189, 248, 0.1)',
            }}
          >
            <Tabs
              value={inputTab}
              onChange={(e, v) => setInputTab(v)}
              sx={{
                mb: 3,
                '& .MuiTab-root': {
                  color: '#94a3b8',
                  '&.Mui-selected': {
                    color: '#38bdf8',
                  },
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#38bdf8',
                  boxShadow: '0 0 10px #38bdf8',
                },
              }}
            >
              <Tab icon={<CodeIcon />} label="Editor" />
              <Tab icon={<UploadFileIcon />} label="Upload File" />
              <Tab icon={<LibraryBooksIcon />} label="Templates" />
            </Tabs>

            {inputTab === 0 && (
              <Box>
                <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
                  <FormControl sx={{ minWidth: 200 }}>
                    <InputLabel sx={{ color: '#94a3b8' }}>Code Type</InputLabel>
                    <Select
                      value={codeType}
                      onChange={handleCodeTypeChange}
                      label="Code Type"
                      sx={{
                        color: '#e2e8f0',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(56, 189, 248, 0.3)',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(56, 189, 248, 0.6)',
                        },
                      }}
                    >
                      <MenuItem value="classical">Classical Code</MenuItem>
                      <MenuItem value="quantum">Quantum Code</MenuItem>
                      <MenuItem value="assembly">Assembly Code</MenuItem>
                    </Select>
                  </FormControl>
                  <motion.div
                    key={codeType}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    {getCodeIcon()}
                  </motion.div>
                </Box>

                <TextField
                  fullWidth
                  multiline
                  rows={12}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      fontFamily: 'monospace',
                      fontSize: '0.9rem',
                      backgroundColor: '#0f172a',
                      color: '#22c55e',
                      '& fieldset': {
                        borderColor: 'rgba(56, 189, 248, 0.3)',
                      },
                      '&:hover fieldset': {
                        borderColor: 'rgba(56, 189, 248, 0.6)',
                      },
                    },
                  }}
                />
              </Box>
            )}

            {inputTab === 1 && (
              <Box
                sx={{
                  height: 300,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px dashed rgba(56, 189, 248, 0.3)',
                  borderRadius: 2,
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'rgba(56, 189, 248, 0.6)',
                    backgroundColor: 'rgba(56, 189, 248, 0.05)',
                  },
                }}
              >
                <Box sx={{ textAlign: 'center' }}>
                  <UploadFileIcon sx={{ fontSize: 60, color: '#38bdf8', mb: 2 }} />
                  <Typography sx={{ color: '#94a3b8' }}>
                    Click or drag file to upload
                  </Typography>
                </Box>
              </Box>
            )}

            {inputTab === 2 && (
              <Box>
                <Typography sx={{ mb: 2, color: '#94a3b8' }}>
                  Select a template to get started:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {Object.keys(codeTemplates).map((type) => (
                    <Button
                      key={type}
                      variant="outlined"
                      onClick={() => {
                        setCodeType(type);
                        setCode(codeTemplates[type]);
                        setInputTab(0);
                      }}
                      sx={{
                        justifyContent: 'flex-start',
                        borderColor: 'rgba(56, 189, 248, 0.3)',
                        color: '#e2e8f0',
                        '&:hover': {
                          borderColor: 'rgba(56, 189, 248, 0.6)',
                          backgroundColor: 'rgba(56, 189, 248, 0.1)',
                        },
                      }}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)} Template
                    </Button>
                  ))}
                </Box>
              </Box>
            )}
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card
            sx={{
              mt: 3,
              p: 3,
              background: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: 3,
              boxShadow: '0 0 30px rgba(168, 85, 247, 0.1)',
            }}
          >
            <Typography
              variant="h6"
              sx={{ mb: 2, color: '#a855f7', fontWeight: 600 }}
            >
              Quantum Configuration
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={optimizationLevel}
                    onChange={(e) => setOptimizationLevel(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#38bdf8',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#38bdf8',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FlashOnIcon sx={{ fontSize: 20, color: '#38bdf8' }} />
                    <Typography sx={{ color: '#e2e8f0' }}>
                      Optimization Level
                    </Typography>
                  </Box>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={entanglementAware}
                    onChange={(e) => setEntanglementAware(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#22c55e',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#22c55e',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <MemoryIcon sx={{ fontSize: 20, color: '#22c55e' }} />
                    <Typography sx={{ color: '#e2e8f0' }}>
                      Entanglement Aware
                    </Typography>
                  </Box>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={hardwareCoDesign}
                    onChange={(e) => setHardwareCoDesign(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#a855f7',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#a855f7',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DeveloperBoardIcon sx={{ fontSize: 20, color: '#a855f7' }} />
                    <Typography sx={{ color: '#e2e8f0' }}>
                      Hardware Co-Design
                    </Typography>
                  </Box>
                }
              />
            </Box>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ marginTop: 24, textAlign: 'center' }}
        >
          <Button
            variant="contained"
            size="large"
            startIcon={<PlayArrowIcon />}
            onClick={handleGenerate}
            disabled={isGenerating}
            sx={{
              px: 6,
              py: 2,
              fontSize: '1.2rem',
              fontWeight: 700,
              background: 'linear-gradient(45deg, #22c55e, #16a34a)',
              boxShadow: '0 0 30px rgba(34, 197, 94, 0.5)',
              '&:hover': {
                background: 'linear-gradient(45deg, #16a34a, #22c55e)',
                boxShadow: '0 0 40px rgba(34, 197, 94, 0.8)',
                transform: 'translateY(-2px)',
              },
              '&:disabled': {
                background: 'rgba(148, 163, 184, 0.3)',
                boxShadow: 'none',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Generate IR
          </Button>

          <AnimatePresence>
            {isGenerating && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Box sx={{ mt: 3, maxWidth: 600, mx: 'auto' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 1,
                      mb: 2,
                    }}
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    >
                      <MemoryIcon sx={{ color: '#38bdf8' }} />
                    </motion.div>
                    <Chip
                      label={currentStage}
                      sx={{
                        background: 'rgba(56, 189, 248, 0.2)',
                        color: '#38bdf8',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'rgba(56, 189, 248, 0.2)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #38bdf8, #22c55e)',
                        borderRadius: 4,
                        boxShadow: '0 0 10px #38bdf8',
                      },
                    }}
                  />
                </Box>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Container>
    </Box>
  );
}
