export const healthModel = {
  getHealth: () => ({ status: 'ok', timestamp: new Date().toISOString() })
};