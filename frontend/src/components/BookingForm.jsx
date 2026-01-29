import { useState } from 'react';
import { createBooking } from '../services/api';
import './BookingForm.css';

function BookingForm({ room, onBookingCreated }) {
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Basic validation
    if (!date || !startTime || !endTime) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      await createBooking({
        roomId: room.id,
        date,
        startTime,
        endTime,
      });
      
      setSuccess(true);
      setDate('');
      setStartTime('');
      setEndTime('');
      
      // Notify parent to refresh bookings
      onBookingCreated();
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-form">
      <h3>Book This Room</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startTime">Start Time</label>
            <input
              type="time"
              id="startTime"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="endTime">End Time</label>
            <input
              type="time"
              id="endTime"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              disabled={loading}
              required
            />
          </div>
        </div>

        {error && <div className="message error">{error}</div>}
        {success && <div className="message success">Booking created successfully!</div>}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Booking...' : 'Create Booking'}
        </button>
      </form>
    </div>
  );
}

export default BookingForm;
