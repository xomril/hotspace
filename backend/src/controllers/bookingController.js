import { createBooking, deleteBooking } from '../services/bookingService.js';

export const createNewBooking = (req, res) => {
  try {
    const bookingData = req.body;
    const booking = createBooking(bookingData);
    res.status(201).json(booking);
  } catch (error) {
    // TODO: Differentiate between validation errors and server errors
    res.status(400).json({ error: error.message });
  }
};

export const cancelBooking = (req, res) => {
  try {
    const { id } = req.params;
    deleteBooking(id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Booking not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to delete booking' });
  }
};
