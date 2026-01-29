import { useState, useEffect } from 'react';
import { fetchRooms } from '../services/api';
import './RoomList.css';

function RoomList({ selectedRoom, onSelectRoom }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      setLoading(true);
      const data = await fetchRooms();
      setRooms(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="room-list loading">
        <div className="loading-header">
          <div className="skeleton skeleton-title"></div>
        </div>
        <div className="loading-cards">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton skeleton-text"></div>
              <div className="skeleton skeleton-text-sm"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="room-list error">
        <div className="error-content">
          <span className="error-icon">⚠️</span>
          <p className="error-message">{error}</p>
          <button onClick={loadRooms} className="retry-btn">
            <span>↻</span> Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="room-list">
      <div className="list-header">
        <h2>Available Rooms</h2>
        <span className="room-count">{rooms.length} rooms</span>
      </div>
      <div className="rooms">
        {rooms.map((room, index) => (
          <div
            key={room.id}
            className={`room-card ${selectedRoom?.id === room.id ? 'selected' : ''}`}
            onClick={() => onSelectRoom(room)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="room-card-bg"></div>
            <div className="room-card-content">
              <div className="room-icon">
                {room.capacity === 1 ? '🪑' : room.capacity <= 4 ? '👥' : '🏢'}
              </div>
              <h3>{room.name}</h3>
              <div className="capacity-badge">
                <span className="capacity-icon">👤</span>
                <span className="capacity-text">{room.capacity} {room.capacity === 1 ? 'person' : 'people'}</span>
              </div>
            </div>
            <div className="room-card-shine"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RoomList;
