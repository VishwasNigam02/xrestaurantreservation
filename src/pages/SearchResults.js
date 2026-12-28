import { useEffect } from "react";
import { FiCheckCircle } from "react-icons/fi";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { getRestaurantsUrl } from "../api";
import chickenOffer from "../assets/offer-chicken.svg";
import ErrorMessage from "../components/ErrorMessage";
import RestaurantCard from "../components/RestaurantCard";
import SearchForm from "../components/SearchForm";
import useFetch from "../useFetch";

// The state and city are in the address, so a refresh keeps the results
function SearchResults({ bookings, onBook }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const state = searchParams.get("state");
  const city = searchParams.get("city");

  const {
    data: restaurants,
    isLoading,
    hasError,
    retry,
  } = useFetch(state && city ? getRestaurantsUrl(state, city) : null);

  useEffect(() => {
    document.title = `Restaurants in ${city} | Restaurant Reservation`;
  }, [city]);

  if (!state || !city) return <Navigate to="/" replace />;

  const handleBook = (booking) => {
    onBook(booking);
    navigate("/my-bookings");
  };

  return (
    <div className="results-page">
      <div className="page-band">
        <div className="container">
          <SearchForm
            key={`${state} ${city}`}
            initialState={state}
            initialCity={city}
          />
        </div>
      </div>
      <div className="container">
        {isLoading && (
          <p className="loading" role="status">
            Finding restaurants in {city}. This can take up to a minute.
          </p>
        )}
        {hasError && (
          <ErrorMessage text="Could not load the restaurants." onRetry={retry} />
        )}
        {!isLoading && !hasError && (
          <>
            <h1>
              {`${restaurants.length} restaurants available in ${city}`}
            </h1>
            <p className="results-note">
              <FiCheckCircle aria-hidden="true" /> Book a table for free, with
              instant confirmation
            </p>
            <div className="list-columns">
              <ul className="cards">
                {restaurants.map((restaurant) => (
                  <RestaurantCard
                    key={`${restaurant.restaurantName} ${restaurant.address}`}
                    restaurant={restaurant}
                    bookings={bookings}
                    onBook={handleBook}
                  />
                ))}
              </ul>
              <img src={chickenOffer} alt="Super delicious food, 50% off" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
