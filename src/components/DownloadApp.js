import { useState } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import phone from "../assets/phone.svg";

function DownloadApp() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSent(true);
  };

  return (
    <section className="tinted" id="app">
      <div className="download container">
        <img src={phone} alt="" />
        <div>
          <h2>
            Download the <span className="blue">Restaurant Booking</span> App
          </h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="phone">Get the link to download the app</label>
            <div className="phone-row">
              <input
                id="phone"
                type="tel"
                placeholder="Enter phone number"
                autoComplete="tel"
                pattern="[0-9+\(\) \-]{7,20}"
                title="Enter a phone number"
                required
              />
              <button type="submit" className="button">
                Send SMS
              </button>
            </div>
            <p role="status">
              {isSent && "This is a demo project, so no SMS was sent."}
            </p>
          </form>
          <div className="stores">
            <a href="https://play.google.com/store">
              <FaGooglePlay aria-hidden="true" /> Google Play
            </a>
            <a href="https://www.apple.com/app-store/">
              <FaApple aria-hidden="true" /> App Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DownloadApp;
