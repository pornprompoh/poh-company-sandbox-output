import express from 'express';
import todoRoutes from '../routes/todoRoutes.js';
import healthRoutes from '../routes/healthRoutes.js';

const app = express();
const port = process.env.PORT || 4100;

app.use(express.json());
app.use('/api/todos', todoRoutes);
app.use('/api/health', healthRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});