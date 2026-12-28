const API_URL = "https://restaurantdata.onrender.com";

export const STATES_URL = `${API_URL}/states`;

export const getCitiesUrl = (state) =>
  `${API_URL}/cities/${encodeURIComponent(state)}`;

export const getRestaurantsUrl = (state, city) =>
  `${API_URL}/restaurants?state=${encodeURIComponent(state)}` +
  `&city=${encodeURIComponent(city)}`;
