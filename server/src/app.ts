import express, { NextFunction, Request, Response } from 'express';
import authRoutes from './routes/auth.routes';
import attendanceRoutes from  './routes/attendance.routes';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'hazri' });
});

app.use('/auth', authRoutes);
app.use('/attendance', attendanceRoutes);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (err as { status?: number }).status;
  if (status === 400) return res.status(400).json({ error: 'Bad request' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

export default app;