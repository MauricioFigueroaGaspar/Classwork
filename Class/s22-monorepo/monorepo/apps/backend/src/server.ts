// apps/backend/src/server.ts
import express from 'express';
import cors from 'cors';
import type { ApiHealthResponse } from '@repo/shared';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const SAMPLE_INITIATIVES = [
  { id: '101', title: 'Campus Solar Canopy', category: 'Energy', votes: 14, description: 'Lorem ipsum', author: 'Dr. X' },
  { id: '102', title: 'Zero-Waste Cafeteria Loop', category: 'Waste', votes: 29, description: 'Lorem ipsum', author: 'Master Splinter' },
  { id: '103', title: 'Urban Rainwater Harvester', category: 'Water', votes: 8, description: 'Lorem ipsum', author: 'Dr. Banner' }
];

app.get('/api/initiatives', (req, res) => {
  res.json(SAMPLE_INITIATIVES);
});

app.post('/api/new', (req, res) => {
  const { title, author } = req.body;
  const initId = SAMPLE_INITIATIVES.length;
  SAMPLE_INITIATIVES.push({
    id: `${initId}`, title, author, votes: 0, description: 'Lorem ipsum', category: 'TBD'
  });
});

app.get('/api/health', (req, res) => {
  const payload: ApiHealthResponse = {
    status: 'ok',
    timestamp: new Date().toISOString()
  };
  res.json(payload);
});

app.listen(PORT, () => {
  console.log(`Express API listening on http://localhost:${PORT}`);
});