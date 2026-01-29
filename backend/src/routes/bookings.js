import express from 'express';
import { createNewBooking, cancelBooking } from '../controllers/bookingController.js';

const router = express.Router();

router.post('/', createNewBooking);
router.delete('/:id', cancelBooking);

export default router;
