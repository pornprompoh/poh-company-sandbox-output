import { todoModel } from '../models/todoModel.js';

export const todoController = {
  getAllTodos: (req, res) => {
    const todos = todoModel.getAll();
    res.status(200).json(todos);
  },
  createTodo: (req, res) => {
    const { text } = req.body;
    const todo = todoModel.add(text);
    res.status(201).json(todo);
  },
  updateTodo: (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    const todo = todoModel.update(id, completed);
    res.status(200).json(todo);
  },
  deleteTodo: (req, res) => {
    const { id } = req.params;
    const deleted = todoModel.delete(id);
    res.status(200).json({ deleted });
  }
};