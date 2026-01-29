import { dataStore } from './dataStore.js';

// TODO: Improve time validation logic
// TODO: Add support for recurring bookings
export const checkForOverlap = (roomId, date, startTime, endTime, excludeBookingId = null) => {
  const existingBookings = dataStore.getBookingsByRoomId(roomId);
  
  for (const booking of existingBookings) {
    if (excludeBookingId && booking.id === excludeBookingId) {
      continue;
    }
    
    if (booking.date !== date) {
      continue;
    }
    
    // Simple time overlap check
    // TODO: Handle edge cases better (e.g., midnight crossover)
    if (
      (startTime >= booking.startTime && startTime <= booking.endTime) ||
      (endTime > booking.startTime && endTime <= booking.endTime) ||
      (startTime <= booking.startTime && endTime >= booking.endTime)
    ) {
      return true;
    }
  }
  
  return false;
};

export const validateBookingData = (bookingData) => {
  const { roomId, date, startTime, endTime } = bookingData;
  
  if (!roomId || !date || !startTime || !endTime) {
    return { valid: false, error: 'Missing required fields' };
  }
  
  const room = dataStore.getRoomById(roomId);
  if (!room) {
    return { valid: false, error: 'Room not found' };
  }
  
  // Basic time validation
  if (startTime >= endTime) {
    return { valid: false, error: 'End time must be after start time' };
  }
  
  // TODO: Add date validation (no past dates)
  // TODO: Add business hours validation
  
  if (checkForOverlap(roomId, date, startTime, endTime)) {
    return { valid: false, error: 'Time slot conflicts with existing booking' };
  }
  
  return { valid: true };
};

export const createBooking = (bookingData) => {
  const validation = validateBookingData(bookingData);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  
  return dataStore.createBooking(bookingData);
};

export const deleteBooking = (bookingId) => {
  const booking = dataStore.getBookingById(bookingId);
  if (!booking) {
    throw new Error('Booking not found');
  }
  
  return dataStore.deleteBooking(bookingId);
};
