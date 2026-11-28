import { healthModel } from '../models/healthModel.js';

export const healthController = {
  getHealth: (req, res) => {
    const health = healthModel.getHealth();
    res.status(200).json(health);
  }
};