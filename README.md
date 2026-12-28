# Restaurant Reservation

A React app for finding restaurants by state and city across the USA, and reserving a table for free.

**Live demo:** https://xrestaurantreservation-chi.vercel.app

## Features

- **Search:** choose a state, then one of its cities, to see the restaurants there. Results have their own address, so they can be refreshed or shared.
- **Booking:** pick a day, from today up to 7 days ahead, and a free time slot. Slots that have passed or that you already booked can't be chosen.
- **My Bookings:** every reservation with its date and time, and a search by restaurant name.
- **Saved data:** bookings stay after a page refresh.
- **Carousels:** the offers on the home page and the days in the booking panel use Swiper.
- **Slow server handling:** loading messages while the API wakes up, and a "Try again" button if it fails.
- **Responsive layout:** works on desktop, tablet and mobile screens.

Bookings are saved in your own browser. This is a practice project, so no real table is reserved.

## Built with

| Package | Used for |
| --- | --- |
| [React](https://react.dev) (Create React App) | User interface |
| [React Router](https://reactrouter.com) | Pages |
| [Swiper](https://swiperjs.com) | Carousels |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons |

## Run it locally

You need [Node.js](https://nodejs.org) 20 or later.

```bash
git clone https://github.com/VishwasNigam02/xrestaurantreservation.git
cd xrestaurantreservation
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home page with the search form, offers, news and FAQs |
| `/search?state=Texas&city=Austin` | Restaurants in a city, and the booking panel |
| `/my-bookings` | Your reservations |

`vercel.json` sends every address to the app, so these pages also open directly on Vercel.

## Project structure

```
src/
├── index.js            Starts the app
├── App.js              Pages, saved bookings, and scrolling between pages
├── App.css             Styles, including the tablet and mobile layouts
├── api.js              Addresses of the restaurant API
├── bookingTimes.js     Works out the days and time slots that are free
├── useFetch.js         Loads data, with loading and error states
├── useLocalStorage.js  useState that also saves to localStorage
├── assets/             Illustrations
├── components/         Navbar, search form, restaurant card, booking panel and more
└── pages/              Home, SearchResults and MyBookings
```

Bookings are saved in `localStorage` under the key `bookings`.

## API

| Request | Returns |
| --- | --- |
| `GET /states` | All states |
| `GET /cities/:state` | The cities of a state |
| `GET /restaurants?state=&city=` | The restaurants in a city |

The API is at `https://restaurantdata.onrender.com`. It can take up to a minute to answer the first request.
