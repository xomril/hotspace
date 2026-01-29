import { dataStore } from '../services/dataStore.js';

export const getAllRooms = (req, res) => {
  try {
    const rooms = dataStore.getAllRooms();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

export const getRoomBookings = (req, res) => {
  try {
    const { id } = req.params;
    
    const room = dataStore.getRoomById(id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    
    const bookings = dataStore.getBookingsByRoomId(id);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};
