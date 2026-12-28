import { useState } from "react";
import { getBookingDays } from "../bookingTimes";
import BookingPanel from "./BookingPanel";
import RestaurantInfo from "./RestaurantInfo";

function RestaurantCard({ restaurant, bookings, onBook }) {
  const [isBooking, setIsBooking] = useState(false);
  const days = getBookingDays(restaurant, bookings);
  const nextFreeDay = days.find((day) => day.freeSlots > 0);

  return (
    <li className="card">
      <div className="card-top">
        <RestaurantInfo restaurant={restaurant} />
        <div className="card-action">
          {nextFreeDay && (
            <span className="free">Available {nextFreeDay.label}</span>
          )}
          <button
            type="button"
            className="button"
            aria-expanded={isBooking}
            onClick={() => setIsBooking(!isBooking)}
          >
            Book FREE Reservation
          </button>
        </div>
      </div>
      {isBooking && (
        <BookingPanel
          days={days}
          onConfirm={(bookingDate, bookingTime) =>
            onBook({ ...restaurant, bookingDate, bookingTime })
          }
        />
      )}
    </li>
  );
}

export default RestaurantCard;
