import express from 'express';
import cors from 'cors';
import instituteRoutes from './src/routes/institute.routes.js';
const app = express();

app.use(cors());
app.use(express.json());
app.use('/institutes', instituteRoutes);
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: "Welcome to CIMS API" });
});

export default app;
