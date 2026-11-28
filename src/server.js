import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { todoController } from './controllers/todoController.js';
import { healthController } from './controllers/healthController.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4100;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/health', healthController.getHealth);
app.get('/api/todos', todoController.getAllTodos);
app.post('/api/todos', todoController.createTodo);
app.patch('/api/todos/:id', todoController.updateTodo);
app.delete('/api/todos/:id', todoController.deleteTodo);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));