import { useState, useEffect } from 'react';
import { fetchRoomBookings } from '../services/api';
import BookingForm from './BookingForm';
import BookingList from './BookingList';
import './RoomDetails.css';

function RoomDetails({ room, onClose }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBookings();
  }, [room.id]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const data = await fetchRoomBookings(room.id);
      setBookings(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingCreated = () => {
    loadBookings();
  };

  const handleBookingDeleted = () => {
    loadBookings();
  };

  return (
    <div className="room-details">
      <div className="details-header">
        <div className="header-content">
          <div className="room-icon-large">
            {room.capacity === 1 ? '🪑' : room.capacity <= 4 ? '👥' : '🏢'}
          </div>
          <div>
            <h2>{room.name}</h2>
            <p className="capacity-info">
              <span className="capacity-icon">👤</span>
              Up to {room.capacity} {room.capacity === 1 ? 'person' : 'people'}
            </p>
          </div>
        </div>
        <button className="close-btn" onClick={onClose}>
          <span>✕</span>
        </button>
      </div>

      <div className="details-content">
        <BookingForm 
          room={room}
          onBookingCreated={handleBookingCreated}
        />

        <div className="bookings-section">
          <div className="section-header">
            <h3>📅 Existing Bookings</h3>
            {!loading && !error && bookings.length > 0 && (
              <span className="booking-count-badge">{bookings.length}</span>
            )}
          </div>
          {loading && (
            <div className="loading-bookings">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton-booking">
                  <div className="skeleton skeleton-text"></div>
                  <div className="skeleton skeleton-text-sm"></div>
                </div>
              ))}
            </div>
          )}
          {error && (
            <div className="error-state">
              <span className="error-icon">⚠️</span>
              <p className="error-text">{error}</p>
            </div>
          )}
          {!loading && !error && (
            <BookingList 
              bookings={bookings}
              onBookingDeleted={handleBookingDeleted}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;
