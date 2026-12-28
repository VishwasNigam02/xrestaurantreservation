import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import noodlesOffer from "../assets/offer-noodles.svg";
import { formatDate } from "../bookingTimes";
import RestaurantInfo from "../components/RestaurantInfo";

function MyBookings({ bookings }) {
  const [text, setText] = useState("");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    document.title = "My Bookings | Restaurant Reservation";
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchText(text.trim().toLowerCase());
  };

  // The latest booking comes first
  const shownBookings = bookings
    .filter(({ restaurantName }) =>
      String(restaurantName).toLowerCase().includes(searchText)
    )
    .reverse();

  return (
    <div className="results-page">
      <div className="page-band">
        <div className="bookings-band container">
          <h1>My Bookings</h1>
          <form className="search-form" onSubmit={handleSubmit}>
            <input
              type="search"
              aria-label="Search by restaurant"
              placeholder="Search By Restaurant"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <button type="submit" className="button">
              <FiSearch aria-hidden="true" />
              Search
            </button>
          </form>
        </div>
      </div>
      <div className="list-columns container">
        <div>
          {bookings.length === 0 && (
            <p>
              You have no bookings yet. <Link to="/#find">Find a restaurant</Link>
            </p>
          )}
          {bookings.length > 0 && shownBookings.length === 0 && (
            <p role="status">No bookings match your search.</p>
          )}
          {shownBookings.length > 0 && (
            <ul className="cards">
              {shownBookings.map((booking, index) => (
                <li className="card card-top" key={bookings.length - index}>
                  <RestaurantInfo restaurant={booking} />
                  <div className="booked-for">
                    <span className="booked-time">{booking.bookingTime}</span>
                    <span className="booked-date">
                      {formatDate(booking.bookingDate)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <img src={noodlesOffer} alt="50% off noodle bowls" />
      </div>
    </div>
  );
}

export default MyBookings;
