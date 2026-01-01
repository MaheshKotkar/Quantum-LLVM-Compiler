import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  Tabs,
  Tab,
  IconButton,
  Snackbar,
} from '@mui/material';
import { motion } from 'framer-motion';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';

const outputs = {
  llvmIR: `; ModuleID = 'quantum_hybrid.ll'
source_filename = "quantum_hybrid.c"
target datalayout = "e-m:e-p270:32:32-p271:32:32-p272:64:64-i64:64-f80:128-n8:16:32:64-S128"
target triple = "x86_64-pc-linux-gnu"

; Quantum entangled register allocation
define dso_local i32 @main() #0 {
entry:
  %sum = alloca i32, align 4
  %i = alloca i32, align 4
  store i32 0, i32* %sum, align 4
  store i32 0, i32* %i, align 4
  br label %for.cond

for.cond:
  %0 = load i32, i32* %i, align 4
  %cmp = icmp slt i32 %0, 10
  br i1 %cmp, label %for.body, label %for.end

for.body:
  %1 = load i32, i32* %i, align 4
  %2 = load i32, i32* %sum, align 4
  %add = add nsw i32 %2, %1
  store i32 %add, i32* %sum, align 4
  br label %for.inc

for.inc:
  %3 = load i32, i32* %i, align 4
  %inc = add nsw i32 %3, 1
  store i32 %inc, i32* %i, align 4
  br label %for.cond

for.end:
  %4 = load i32, i32* %sum, align 4
  ret i32 %4
}`,
  optimizedIR: `; Quantum-Optimized LLVM IR with QAOA passes
; Optimization Level: O3 + Quantum Entanglement Aware

define dso_local i32 @main() #0 {
entry:
  ; Quantum register pre-allocation
  %sum.quantum = phi i32 [ 0, %entry ], [ %add, %for.body ]
  %i.quantum = phi i32 [ 0, %entry ], [ %inc, %for.body ]
  br label %for.cond

for.cond:
  %cmp = icmp slt i32 %i.quantum, 10
  br i1 %cmp, label %for.body, label %for.end, !llvm.loop !quantum_entangled

for.body:
  %add = add nsw i32 %sum.quantum, %i.quantum
  %inc = add nsw i32 %i.quantum, 1
  br label %for.cond

for.end:
  ret i32 %sum.quantum
}

!quantum_entangled = !{!"quantum_loop", i32 1, i32 4}`,
  machineCode: `main:
.LFB0:
    pushq   %rbp
    movq    %rsp, %rbp

    ; Quantum-optimized register allocation
    xorl    %eax, %eax      ; sum = 0
    xorl    %ecx, %ecx      ; i = 0

.L2:
    cmpl    $10, %ecx       ; compare i with 10
    jge     .L3             ; jump if i >= 10

    addl    %ecx, %eax      ; sum += i
    incl    %ecx            ; i++
    jmp     .L2             ; loop back

.L3:
    popq    %rbp
    ret                     ; return sum

; Quantum Circuit Metadata
; Entanglement depth: 4
; Gate count: 127
; Qubit allocation: 8 qubits`,
};

export default function OutputSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const tabs = [
    { label: 'LLVM IR', content: outputs.llvmIR },
    { label: 'Optimized IR', content: outputs.optimizedIR },
    { label: 'Machine Code', content: outputs.machineCode },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(tabs[activeTab].content);
    setCopied(true);
  };

  return (
    <Box
      id="output"
      sx={{
        minHeight: '100vh',
        py: 8,
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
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
              color: '#22c55e',
            }}
          >
            Generated Output
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              textAlign: 'center',
              color: '#94a3b8',
            }}
          >
            View your compiled intermediate representation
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
              background: 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(34, 197, 94, 0.2)',
              borderRadius: 3,
              boxShadow: '0 0 30px rgba(34, 197, 94, 0.1)',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                borderBottom: '1px solid rgba(34, 197, 94, 0.2)',
                background: 'rgba(30, 41, 59, 0.5)',
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(e, v) => setActiveTab(v)}
                sx={{
                  '& .MuiTab-root': {
                    color: '#94a3b8',
                    fontFamily: 'monospace',
                    fontWeight: 600,
                    '&.Mui-selected': {
                      color: '#22c55e',
                    },
                  },
                  '& .MuiTabs-indicator': {
                    backgroundColor: '#22c55e',
                    height: 3,
                    boxShadow: '0 0 10px #22c55e',
                  },
                }}
              >
                {tabs.map((tab, index) => (
                  <Tab key={index} label={tab.label} />
                ))}
              </Tabs>
            </Box>

            <Box sx={{ position: 'relative' }}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box
                  sx={{
                    p: 3,
                    fontFamily: 'monospace',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    color: '#22c55e',
                    backgroundColor: '#0a0f1a',
                    minHeight: 400,
                    maxHeight: 600,
                    overflowY: 'auto',
                    position: 'relative',
                    '&::after': {
                      content: '"_"',
                      animation: 'blink 1s infinite',
                      marginLeft: 1,
                    },
                    '@keyframes blink': {
                      '0%, 50%': { opacity: 1 },
                      '51%, 100%': { opacity: 0 },
                    },
                  }}
                >
                  <pre style={{ margin: 0 }}>{tabs[activeTab].content}</pre>
                </Box>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                }}
              >
                <IconButton
                  onClick={handleCopy}
                  sx={{
                    background: 'rgba(34, 197, 94, 0.2)',
                    color: '#22c55e',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      background: 'rgba(34, 197, 94, 0.3)',
                      boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)',
                    },
                  }}
                >
                  {copied ? <CheckIcon /> : <ContentCopyIcon />}
                </IconButton>
              </motion.div>
            </Box>
          </Card>
        </motion.div>

        <Snackbar
          open={copied}
          autoHideDuration={2000}
          onClose={() => setCopied(false)}
          message="Copied to clipboard!"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />
      </Container>
    </Box>
  );
}
