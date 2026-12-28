import { FiThumbsUp } from "react-icons/fi";
import restaurantIcon from "../assets/restaurant.svg";

// The details that a search result and a booking have in common
function RestaurantInfo({ restaurant }) {
  const { restaurantName, address, city, state, rating } = restaurant;

  return (
    <>
      <img src={restaurantIcon} alt="" className="restaurant-icon" />
      <div className="restaurant-info">
        <h3>{restaurantName}</h3>
        <p className="place">{[city, state].filter(Boolean).join(", ")}</p>
        <p>{address}</p>
        <p>
          <strong className="free">FREE</strong> table reservation
        </p>
        <p className="rating" aria-label={`Rated ${rating || 0} out of 5`} role="img">
          <FiThumbsUp aria-hidden="true" /> {rating || 0}
        </p>
      </div>
    </>
  );
}

export default RestaurantInfo;
