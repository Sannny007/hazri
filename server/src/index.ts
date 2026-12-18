import express from 'express';

const app = express();
const PORT = Number(process.env.PORT) || 4001;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'hazri' });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`HAZRI server running on port ${PORT}`);
});