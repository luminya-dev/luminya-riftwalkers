import express from 'express';

const app = express();
const PORT = 3000;

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Riftwalkers server alive',
    time: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`⚡ Riftwalker server running on http://localhost:${PORT}`);
});