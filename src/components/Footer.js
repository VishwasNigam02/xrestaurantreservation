import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
} from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

const SOCIAL_LINKS = [
  { name: "Facebook", url: "https://www.facebook.com", Icon: FaFacebookF },
  { name: "Twitter", url: "https://twitter.com", Icon: FaTwitter },
  { name: "Instagram", url: "https://www.instagram.com", Icon: FaInstagram },
  { name: "Pinterest", url: "https://www.pinterest.com", Icon: FaPinterestP },
];

const PAGE_LINKS = [
  { text: "Home", to: "/" },
  { text: "Find Restaurants", to: "/#find" },
  { text: "My Bookings", to: "/my-bookings" },
  { text: "Special Menus", to: "/#offers" },
  { text: "Reservations", to: "/#reservations" },
  { text: "Latest News", to: "/#news" },
  { text: "Table Booking", to: "/#table-booking" },
  { text: "FAQs", to: "/#faqs" },
  { text: "Download the App", to: "/#app" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top container">
        <div>
          <img src={logo} alt="Restaurant" className="logo" />
          <div className="social">
            {SOCIAL_LINKS.map(({ name, url, Icon }) => (
              <a key={name} href={url} aria-label={name}>
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          {PAGE_LINKS.map(({ text, to }) => (
            <Link key={text} to={to}>
              <FiChevronRight aria-hidden="true" /> {text}
            </Link>
          ))}
        </nav>
      </div>
      <p className="container">
        Copyright ©{new Date().getFullYear()} Restaurant. All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;
