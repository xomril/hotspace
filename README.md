# 🔥 Hotspace - Workspace Booking System

A simple full-stack web application for booking workspace rooms. Built as a starting point for conversational coding and incremental improvements.

## Features

- 📋 View available workspace rooms
- 📅 Book a room for specific date and time
- 👀 View existing bookings per room
- ❌ Cancel bookings
- ⚡ Real-time validation for booking conflicts

## Tech Stack

**Backend:**
- Node.js with Express
- JSON file storage (no database required)
- RESTful API

**Frontend:**
- React 18
- Vite
- Vanilla CSS

## Project Structure

```
/backend
  /src
    /controllers    - Request handlers
    /routes        - API route definitions
    /services      - Business logic
    /models        - Data models
  package.json
  data.json       - Auto-generated data storage

/frontend
  /src
    /components    - React components
    /services      - API client
  package.json

README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. **Install Backend Dependencies**

```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**

```bash
cd frontend
npm install
```

### Running the Application

You'll need two terminal windows:

**Terminal 1 - Backend:**

```bash
cd backend
npm start
```

The backend will start on `http://localhost:3000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

Open your browser to `http://localhost:5173` to use the app.

### Development Mode

For backend hot-reload during development:

```bash
cd backend
npm run dev
```

## API Documentation

### Endpoints

#### Get All Rooms
```http
GET /rooms
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Focus Room A",
    "capacity": 1
  }
]
```

#### Get Room Bookings
```http
GET /rooms/:id/bookings
```

**Response:**
```json
[
  {
    "id": 1,
    "roomId": 1,
    "date": "2024-03-20",
    "startTime": "09:00",
    "endTime": "11:00",
    "createdAt": "2024-03-19T10:30:00.000Z"
  }
]
```

#### Create Booking
```http
POST /bookings
Content-Type: application/json

{
  "roomId": 1,
  "date": "2024-03-20",
  "startTime": "09:00",
  "endTime": "11:00"
}
```

**Success Response:**
```json
{
  "id": 1,
  "roomId": 1,
  "date": "2024-03-20",
  "startTime": "09:00",
  "endTime": "11:00",
  "createdAt": "2024-03-19T10:30:00.000Z"
}
```

**Error Response:**
```json
{
  "error": "Time slot conflicts with existing booking"
}
```

#### Cancel Booking
```http
DELETE /bookings/:id
```

**Success Response:** `204 No Content`

**Error Response:**
```json
{
  "error": "Booking not found"
}
```

## Example API Requests

Using `curl`:

```bash
# Get all rooms
curl http://localhost:3000/rooms

# Get bookings for room 1
curl http://localhost:3000/rooms/1/bookings

# Create a booking
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 1,
    "date": "2024-03-20",
    "startTime": "09:00",
    "endTime": "11:00"
  }'

# Cancel a booking
curl -X DELETE http://localhost:3000/bookings/1
```

## Areas for Improvement

This project intentionally leaves room for enhancements. Here are some ideas:

### Backend
- [ ] Add user authentication and authorization
- [ ] Migrate to a real database (PostgreSQL, MongoDB)
- [ ] Add input validation middleware
- [ ] Implement request logging
- [ ] Add rate limiting
- [ ] Support recurring bookings
- [ ] Add email notifications
- [ ] Implement booking search and filters

### Frontend
- [ ] Add user authentication UI
- [ ] Improve mobile responsiveness
- [ ] Add dark mode
- [ ] Implement a calendar view
- [ ] Add booking duration presets (30min, 1hr, 2hr)
- [ ] Show real-time availability
- [ ] Add pagination for bookings list
- [ ] Improve error handling and user feedback
- [ ] Add loading skeletons
- [ ] Implement booking edit functionality

### General
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline
- [ ] Add Docker support
- [ ] Improve validation for past dates
- [ ] Add timezone support
- [ ] Implement proper logging

## Contributing

This project is designed for exploratory development and refactoring through conversational coding. Feel free to experiment, break things, and improve them!

## License

MIT
