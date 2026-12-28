import { useEffect } from "react";
import {
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiHome,
  FiMapPin,
  FiSmartphone,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import chef from "../assets/chef.svg";
import dining from "../assets/dining.svg";
import logo from "../assets/logo.svg";
import table from "../assets/table.svg";
import team from "../assets/team.svg";
import OffersCarousel from "../components/OffersCarousel";
import SearchForm from "../components/SearchForm";

const SHORTCUTS = [
  { text: "Restaurants", to: "/#find", Icon: FiHome },
  { text: "Locations", to: "/#find", Icon: FiMapPin },
  { text: "Reservations", to: "/my-bookings", Icon: FiCalendar, isActive: true },
  { text: "Special Menus", to: "/#offers", Icon: FiBookOpen },
  { text: "Get the App", to: "/#app", Icon: FiSmartphone },
];

const BENEFITS = [
  "Easy Online Booking",
  "Special Occasion Catering",
  "Instant Confirmation",
];

const NEWS = [
  "Top 10 Fine Dining Experiences You Must Try",
  "How to Choose the Right Table for a Celebration",
  "Five Small Restaurants Worth the Trip",
];

const FAQS = [
  {
    question: "How does the reservation system work?",
    answer:
      "Choose a state and a city, pick a restaurant, then select a day and a time slot. Your table appears in My Bookings.",
  },
  {
    question: "How far ahead can I book?",
    answer: "You can book a table for today or any of the next 7 days.",
  },
  {
    question: "Does a reservation cost anything?",
    answer: "No. Every table reservation is free.",
  },
  {
    question: "Where can I see my reservations?",
    answer:
      "Open My Bookings from the menu. Bookings are saved in the browser you used to make them.",
  },
];

function Home() {
  useEffect(() => {
    document.title = "Restaurant Reservation";
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-top container">
          <div>
            <p className="hero-lead">Skip the wait! Reserve Online</p>
            <h1>
              Table <span className="blue">Reservation</span>
            </h1>
            <p>
              Connect instantly with our platform to reserve tables at your
              favorite restaurants.
            </p>
            <Link to="/#find" className="button">
              Find Restaurants
            </Link>
          </div>
          <img src={chef} alt="" />
        </div>
        <div className="find-box container" id="find">
          <SearchForm />
          <h2>You may be looking for</h2>
          <div className="shortcuts">
            {SHORTCUTS.map(({ text, to, Icon, isActive }) => (
              <Link key={text} to={to} className={isActive ? "active" : ""}>
                <Icon aria-hidden="true" />
                {text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container" id="offers" aria-label="Offers">
        <OffersCarousel />
      </section>

      <section className="tinted" id="reservations">
        <div className="about container">
          <img src={logo} alt="" />
          <div>
            <p className="eyebrow">Experience Excellence in Dining</p>
            <h2>
              Table <span className="blue">Reservation</span>
            </h2>
            <p>
              Enjoy dining hassle-free with our reservation system. Book your
              perfect table and enjoy an exceptional dining experience.
            </p>
            <ul>
              {BENEFITS.map((benefit) => (
                <li key={benefit}>
                  <FiCheckCircle aria-hidden="true" /> {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container news" id="news">
        <p className="eyebrow">Blog &amp; News</p>
        <h2>Read Our Latest News</h2>
        <div className="news-cards">
          {NEWS.map((title) => (
            <article key={title}>
              <img src={table} alt="" />
              <p className="news-label">Dining</p>
              <p className="news-title">{title}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tinted" id="table-booking">
        <div className="table-booking container">
          <div>
            <p className="eyebrow">Friendly Teams, Great Tables</p>
            <h2>Table Booking</h2>
            <p>
              Discover the perfect dining experience for any moment. From an
              intimate dinner to a special celebration, choose a restaurant and
              a time that suits you, and the team will have your table ready.
            </p>
          </div>
          <img src={team} alt="" />
        </div>
      </section>

      <section className="container faqs" id="faqs">
        <p className="eyebrow">Get Your Answer</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-columns">
          <img src={dining} alt="" />
          <div>
            {FAQS.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
