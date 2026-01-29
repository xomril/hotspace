import { useState } from 'react';
import RoomList from './components/RoomList';
import RoomDetails from './components/RoomDetails';
import './App.css';

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-glow"></div>
        <h1>🔥 Hotspace</h1>
        <p>Book your perfect workspace</p>
      </header>
      
      <main className="app-main">
        <div className="app-content">
          <RoomList 
            selectedRoom={selectedRoom}
            onSelectRoom={setSelectedRoom}
          />
          
          {selectedRoom ? (
            <RoomDetails 
              room={selectedRoom}
              onClose={() => setSelectedRoom(null)}
            />
          ) : (
            <div className="empty-state">
              <div className="empty-state-content">
                <div className="empty-state-icon">🎯</div>
                <h2>Select a Room to Get Started</h2>
                <p>Choose a workspace from the list to view details and make a booking</p>
                <div className="empty-state-features">
                  <div className="feature-item">
                    <span className="feature-icon">📅</span>
                    <span>Easy Booking</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">⚡</span>
                    <span>Instant Confirmation</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">🎨</span>
                    <span>Beautiful Interface</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  );
}

export default App;
