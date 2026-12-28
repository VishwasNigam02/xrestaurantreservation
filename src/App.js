import { useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import useLocalStorage from "./useLocalStorage";
import DownloadApp from "./components/DownloadApp";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MyBookings from "./pages/MyBookings";
import SearchResults from "./pages/SearchResults";

function App() {
  const [bookings, setBookings] = useLocalStorage("bookings", []);
  const { pathname, hash, key } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  // React Router keeps the old scroll position, so start each page at the top,
  // or at the section a link such as "/#offers" points to
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) {
      section.scrollIntoView();
    } else if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
      // Tells keyboard and screen reader users that the page changed
      mainRef.current.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
  }, [pathname, hash, key]);

  const addBooking = (booking) => setBookings([...bookings, booking]);

  return (
    <>
      <Navbar />
      <main ref={mainRef} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/search"
            element={<SearchResults bookings={bookings} onBook={addBooking} />}
          />
          <Route
            path="/my-bookings"
            element={<MyBookings bookings={bookings} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <DownloadApp />
      </main>
      <Footer />
    </>
  );
}

export default App;
