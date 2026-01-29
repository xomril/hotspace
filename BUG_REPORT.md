# 🐛 Known Bug - For Learning Exercise

## Bug Description

There is a **subtle bug** in the booking system that affects time slot availability. Your task is to find and fix it!

## Symptoms

Users are reporting that they cannot book back-to-back time slots for the same room. For example:
- If someone books a room from **9:00 AM to 10:00 AM**
- Another user trying to book **10:00 AM to 11:00 AM** gets an error saying "Time slot conflicts with existing booking"

This shouldn't happen - back-to-back bookings should be allowed since they don't actually overlap.

## Your Mission

1. **Reproduce the bug:**
   - Start the backend and frontend
   - Book a room for a specific time slot (e.g., 09:00 - 10:00)
   - Try to book the same room immediately after (e.g., 10:00 - 11:00)
   - You should see the conflict error

2. **Find the bug:**
   - Think about where time overlap validation happens
   - Look at the backend logic
   - Consider edge cases in time comparisons

3. **Fix the bug:**
   - Modify the code to allow back-to-back bookings
   - Make sure actual overlapping bookings are still prevented
   - Test your fix thoroughly

4. **Test edge cases:**
   - Back-to-back bookings (should work)
   - Overlapping bookings (should be blocked)
   - Bookings that start before and end after another (should be blocked)
   - Same start time (should be blocked)

## Hints

<details>
<summary>Click here if you need a hint (try to find it yourself first!)</summary>

The bug is in the **backend**, specifically in the time overlap checking logic. Look at how we compare time ranges.

</details>

<details>
<summary>Click for another hint</summary>

When checking if times overlap, think about the difference between:
- `startTime < endTime` (strictly less than)
- `startTime <= endTime` (less than or equal)

Which one should we use for time boundaries?

</details>

<details>
<summary>Click for the location</summary>

Check the `checkForOverlap` function in `/backend/src/services/bookingService.js`

</details>

## Learning Objectives

By fixing this bug, you'll learn:
- ✅ How to debug backend API logic
- ✅ Understanding edge cases in time comparisons
- ✅ Writing better validation logic
- ✅ Testing your fixes with real scenarios
- ✅ The importance of boundary conditions in programming

## Bonus Challenge

After fixing the bug:
1. Add unit tests to prevent this from happening again
2. Add better error messages that distinguish between different types of conflicts
3. Consider adding a "buffer time" feature between bookings

Good luck! 🚀

---

**Note to collaborators:** Please don't spoil the solution for others who want to practice debugging. Let them discover and fix it themselves!
