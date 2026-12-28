import { useState } from "react";
import { A11y, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { formatDate } from "../bookingTimes";

function BookingPanel({ days, onConfirm }) {
  const [date, setDate] = useState(days[0].date);
  const [time, setTime] = useState("");

  // The list of days moves on at midnight, so the chosen day may be gone
  const selectedDay = days.find((day) => day.date === date) || days[0];
  const isTimeFree = selectedDay.periods.some((period) =>
    period.slots.some((slot) => slot.time === time && slot.isFree)
  );

  const handleDateChange = (newDate) => {
    setDate(newDate);
    setTime("");
  };

  return (
    <div className="booking-panel">
      <Swiper
        modules={[Navigation, A11y]}
        navigation
        slidesPerView={2}
        breakpoints={{ 600: { slidesPerView: 3 }, 1100: { slidesPerView: 4 } }}
        className="days"
      >
        {days.map((day) => (
          <SwiperSlide key={day.date}>
            <button
              type="button"
              className="day"
              aria-pressed={day === selectedDay}
              onClick={() => handleDateChange(day.date)}
            >
              <p>{day.label}</p>
              <span className={day.freeSlots > 0 ? "free" : "full"}>
                {day.freeSlots > 0
                  ? `${day.freeSlots} slots available`
                  : "No slots left"}
              </span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {selectedDay.periods.map(({ name, slots }) => (
        <div className="period" key={name}>
          <p>{name}</p>
          <div className="slots">
            {slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                className="slot"
                disabled={!slot.isFree}
                aria-pressed={slot.isFree && slot.time === time}
                onClick={() => setTime(slot.time)}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="confirm">
        <span role="status">
          {isTimeFree
            ? `${formatDate(selectedDay.date)} at ${time}`
            : "Choose a time to continue"}
        </span>
        <button
          type="button"
          className="button"
          disabled={!isTimeFree}
          onClick={() => onConfirm(selectedDay.date, time)}
        >
          Confirm booking
        </button>
      </div>
    </div>
  );
}

export default BookingPanel;
