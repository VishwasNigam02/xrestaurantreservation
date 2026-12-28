import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { STATES_URL, getCitiesUrl } from "../api";
import useFetch from "../useFetch";
import Dropdown from "./Dropdown";
import ErrorMessage from "./ErrorMessage";

function SearchForm({ initialState = "", initialCity = "" }) {
  const [state, setState] = useState(initialState);
  const [city, setCity] = useState(initialCity);
  const [showHint, setShowHint] = useState(false);
  const navigate = useNavigate();

  const states = useFetch(STATES_URL);
  const cities = useFetch(state ? getCitiesUrl(state) : null);

  const handleStateChange = (newState) => {
    if (newState === state) return;
    setState(newState);
    setCity("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!state || !city) {
      setShowHint(true);
      return;
    }
    setShowHint(false);
    navigate(`/search?${new URLSearchParams({ state, city })}`);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <Dropdown
        id="state"
        label="State"
        options={states.data}
        value={state}
        onChange={handleStateChange}
        isLoading={states.isLoading}
      />
      <Dropdown
        id="city"
        label="City"
        options={cities.data}
        value={city}
        onChange={setCity}
        isLoading={cities.isLoading}
        disabled={!state}
      />
      <button type="submit" id="searchBtn" className="button">
        <FiSearch aria-hidden="true" />
        Search
      </button>
      <div className="search-message" role="status">
        {showHint && (!state || !city) && "Choose a state and a city first."}
        {(states.isLoading || cities.isLoading) && (
          <span>Getting locations. The first time can take up to a minute.</span>
        )}
      </div>
      {states.hasError && (
        <ErrorMessage text="Could not load the states." onRetry={states.retry} />
      )}
      {cities.hasError && (
        <ErrorMessage text="Could not load the cities." onRetry={cities.retry} />
      )}
    </form>
  );
}

export default SearchForm;
