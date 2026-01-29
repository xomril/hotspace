import express from 'express';
import { getAllRooms, getRoomBookings } from '../controllers/roomController.js';

const router = express.Router();

router.get('/', getAllRooms);
router.get('/:id/bookings', getRoomBookings);

export default router;
