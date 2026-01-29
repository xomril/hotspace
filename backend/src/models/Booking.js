export class Booking {
  constructor(id, roomId, date, startTime, endTime) {
    this.id = id;
    this.roomId = roomId;
    this.date = date;
    this.startTime = startTime;
    this.endTime = endTime;
    this.createdAt = new Date().toISOString();
  }
}
