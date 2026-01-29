import { useState } from 'react';
import { deleteBooking } from '../services/api';
import './BookingList.css';

function BookingList({ bookings, onBookingDeleted }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (bookingId) => {
    // Custom confirmation with better styling
    const confirmed = window.confirm('🗑️ Cancel this booking?\n\nThis action cannot be undone.');
    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(bookingId);
      await deleteBooking(bookingId);
      onBookingDeleted();
    } catch (err) {
      // Better error notification
      alert(`❌ Failed to cancel booking\n\n${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  if (bookings.length === 0) {
    return <p className="no-bookings">No bookings yet. Be the first to book!</p>;
  }

  // Sort bookings by date and time
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });

  return (
    <div className="booking-list">
      {sortedBookings.map((booking) => (
        <div key={booking.id} className="booking-item">
          <div className="booking-info">
            <div className="booking-date">📅 {booking.date}</div>
            <div className="booking-time">
              🕐 {booking.startTime} - {booking.endTime}
            </div>
            <div className="booking-created">
              Created: {new Date(booking.createdAt).toLocaleString()}
            </div>
          </div>
          <button
            onClick={() => handleDelete(booking.id)}
            disabled={deletingId === booking.id}
            className="delete-btn"
          >
            {deletingId === booking.id ? 'Canceling...' : 'Cancel'}
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookingList;
