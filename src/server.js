import express from 'express';
import healthRoutes from '../routes/healthRoutes.js';
import todoRoutes from '../routes/todoRoutes.js';

const app = express();
const port = process.env.PORT || 4100;

app.use(express.json());
app.use('/api/health', healthRoutes);
app.use('/api/todos', todoRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
