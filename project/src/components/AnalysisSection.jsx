import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  Grid,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import PieChartIcon from '@mui/icons-material/PieChart';
import BarChartIcon from '@mui/icons-material/BarChart';

const barData = [
  { level: 'O0', time: 120, quantum: 80 },
  { level: 'O1', time: 95, quantum: 65 },
  { level: 'O2', time: 70, quantum: 45 },
  { level: 'O3', time: 55, quantum: 30 },
  { level: 'QAOA', time: 40, quantum: 20 },
];

const lineData = [
  { step: 1, quantum: 120, classical: 450 },
  { step: 2, quantum: 135, classical: 380 },
  { step: 3, quantum: 145, classical: 320 },
  { step: 4, quantum: 150, classical: 280 },
  { step: 5, quantum: 155, classical: 250 },
  { step: 6, quantum: 158, classical: 230 },
];

const pieData = [
  { name: 'Quantum', value: 35 },
  { name: 'Classical', value: 45 },
  { name: 'Hybrid', value: 20 },
];

const COLORS = ['#a855f7', '#38bdf8', '#22c55e'];

export default function AnalysisSection() {
  const [metric, setMetric] = useState('time');

  const chartCards = [
    {
      title: 'Optimization Levels vs Execution Time',
      icon: <BarChartIcon />,
      color: '#38bdf8',
      chart: (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis dataKey="level" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: 8,
                color: '#e2e8f0',
              }}
            />
            <Legend />
            <Bar dataKey="time" fill="#38bdf8" name="Execution Time (ms)" />
            <Bar dataKey="quantum" fill="#a855f7" name="Quantum Gates" />
          </BarChart>
        </ResponsiveContainer>
      ),
    },
    {
      title: 'Quantum vs Classical Instructions',
      icon: <ShowChartIcon />,
      color: '#22c55e',
      chart: (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis dataKey="step" stroke="#94a3b8" label={{ value: 'Compilation Step', position: 'insideBottom', offset: -5 }} />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                borderRadius: 8,
                color: '#e2e8f0',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="quantum"
              stroke="#a855f7"
              strokeWidth={3}
              name="Quantum Instructions"
              dot={{ fill: '#a855f7', r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="classical"
              stroke="#38bdf8"
              strokeWidth={3}
              name="Classical Instructions"
              dot={{ fill: '#38bdf8', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ),
    },
    {
      title: 'Resource Allocation',
      icon: <PieChartIcon />,
      color: '#a855f7',
      chart: (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                borderRadius: 8,
                color: '#e2e8f0',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      ),
    },
  ];

  return (
    <Box
      id="analysis"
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
              color: '#a855f7',
            }}
          >
            Quantum-Classical Analysis
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              textAlign: 'center',
              color: '#94a3b8',
            }}
          >
            Performance metrics and resource utilization
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel sx={{ color: '#94a3b8' }}>Metric</InputLabel>
              <Select
                value={metric}
                onChange={(e) => setMetric(e.target.value)}
                label="Metric"
                sx={{
                  color: '#e2e8f0',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(168, 85, 247, 0.3)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(168, 85, 247, 0.6)',
                  },
                }}
              >
                <MenuItem value="time">Time</MenuItem>
                <MenuItem value="space">Space</MenuItem>
                <MenuItem value="entanglement">Entanglement Depth</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </motion.div>

        <Grid container spacing={3} sx={{ mt: 1 }} alignItems="stretch">
          {chartCards.map((card, index) => (
            <Grid
              item
              key={index}
              xs={12}
              sm={6}
              md={4}
              sx={{ display: 'flex', flex: '1 1 0' }}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                style={{ display: 'flex', height: '100%', flex: 1 }}
              >
                <Card
                  sx={{
                    p: 3,
                    height: '100%',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    background: 'rgba(30, 41, 59, 0.5)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid rgba(${card.color === '#38bdf8' ? '56, 189, 248' : card.color === '#22c55e' ? '34, 197, 94' : '168, 85, 247'}, 0.2)`,
                    borderRadius: 3,
                    boxShadow: `0 0 30px rgba(${card.color === '#38bdf8' ? '56, 189, 248' : card.color === '#22c55e' ? '34, 197, 94' : '168, 85, 247'}, 0.1)`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: `0 0 40px rgba(${card.color === '#38bdf8' ? '56, 189, 248' : card.color === '#22c55e' ? '34, 197, 94' : '168, 85, 247'}, 0.3)`,
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ color: card.color, mr: 1 }}>{card.icon}</Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: card.color,
                        fontWeight: 600,
                        fontSize: '1rem',
                      }}
                    >
                      {card.title}
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>{card.chart}</Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
