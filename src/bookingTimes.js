const DAYS_AHEAD = 7;

// Hours on the 24-hour clock
const HOURS = {
  Morning: [8, 9, 10, 11],
  Afternoon: [12, 13, 14, 15],
  Evening: [18, 19, 20, 21],
};

const formatHour = (hour) =>
  `${String(hour % 12 || 12).padStart(2, "0")}:00 ${hour < 12 ? "AM" : "PM"}`;

// Gives a local date as text, such as 2025-04-02.
// toISOString isn't used because it gives the UTC date, not the local one.
const toDateText = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

// Turns 2025-04-02 into "Wed, Apr 2". The time keeps it on the same local day.
export const formatDate = (dateText) => {
  const date = new Date(`${dateText}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateText;

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

// Returns the days that can be booked: today and the next 7 days.
// A time slot is taken once it has passed or this restaurant has a booking for it.
export const getBookingDays = (restaurant, bookings) => {
  const now = new Date();

  return Array.from({ length: DAYS_AHEAD + 1 }, (_, index) => {
    const date = toDateText(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + index)
    );
    const bookedTimes = bookings
      .filter(
        (booking) =>
          booking.restaurantName === restaurant.restaurantName &&
          booking.address === restaurant.address &&
          booking.bookingDate === date
      )
      .map((booking) => booking.bookingTime);

    const periods = Object.entries(HOURS).map(([name, hours]) => ({
      name,
      slots: hours.map((hour) => {
        const time = formatHour(hour);
        const hasPassed = index === 0 && hour <= now.getHours();
        return { time, isFree: !hasPassed && !bookedTimes.includes(time) };
      }),
    }));

    return {
      date,
      label: ["Today", "Tomorrow"][index] || formatDate(date),
      periods,
      freeSlots: periods
        .flatMap((period) => period.slots)
        .filter((slot) => slot.isFree).length,
    };
  });
};
