import express from 'express';
import cors from 'cors';
import roomRoutes from './routes/rooms.js';
import bookingRoutes from './routes/bookings.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// TODO: Add request logging middleware
// TODO: Add rate limiting

// Routes
app.use('/rooms', roomRoutes);
app.use('/bookings', bookingRoutes);

// Basic health check
app.get('/', (req, res) => {
  res.json({ message: 'Hotspace API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
