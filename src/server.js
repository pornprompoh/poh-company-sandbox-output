import express from 'express';
import healthRoutes from './routes/healthRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

const PORT = process.env.PORT || 4100;
const app = express();

app.use(express.json());
app.use('/api/health', healthRoutes);
app.use('/api/todos', todoRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));