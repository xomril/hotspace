import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Room } from '../models/Room.js';
import { Booking } from '../models/Booking.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '../../data.json');

// Initialize with sample data
const defaultData = {
  rooms: [
    { id: 1, name: 'Focus Room A', capacity: 1 },
    { id: 2, name: 'Collaboration Space B', capacity: 4 },
    { id: 3, name: 'Conference Room C', capacity: 8 },
    { id: 4, name: 'Quiet Study D', capacity: 2 }
  ],
  bookings: []
};

class DataStore {
  constructor() {
    this.data = this.loadData();
  }

  loadData() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const fileData = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(fileData);
      }
    } catch (error) {
      console.log('No existing data file, using defaults');
    }
    return JSON.parse(JSON.stringify(defaultData));
  }

  saveData() {
    // TODO: Add error handling for file write operations
    fs.writeFileSync(DATA_FILE, JSON.stringify(this.data, null, 2));
  }

  // Room operations
  getAllRooms() {
    return this.data.rooms;
  }

  getRoomById(id) {
    return this.data.rooms.find(room => room.id === parseInt(id));
  }

  // Booking operations
  getAllBookings() {
    return this.data.bookings;
  }

  getBookingsByRoomId(roomId) {
    return this.data.bookings.filter(booking => booking.roomId === parseInt(roomId));
  }

  getBookingById(id) {
    return this.data.bookings.find(booking => booking.id === parseInt(id));
  }

  createBooking(bookingData) {
    const newId = this.data.bookings.length > 0 
      ? Math.max(...this.data.bookings.map(b => b.id)) + 1 
      : 1;
    
    const booking = new Booking(
      newId,
      bookingData.roomId,
      bookingData.date,
      bookingData.startTime,
      bookingData.endTime
    );
    
    this.data.bookings.push(booking);
    this.saveData();
    return booking;
  }

  deleteBooking(id) {
    const index = this.data.bookings.findIndex(booking => booking.id === parseInt(id));
    if (index === -1) {
      return false;
    }
    this.data.bookings.splice(index, 1);
    this.saveData();
    return true;
  }
}

export const dataStore = new DataStore();
