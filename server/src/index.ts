import express from 'express';
import cors from 'cors';
import projectRoutes from './routes/projects.js';
import generateRoutes from './routes/generate.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api', projectRoutes);
app.use('/api', generateRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
