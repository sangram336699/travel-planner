import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="bg-black text-white pt-5 pb-3 mt-auto"
      style={{ position: "relative", bottom: 0, width: "100%" }}
    >
      <div className="container">
        <div className="row text-start">
          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">TripCraft</h5>
            <p className="small">
              TripCraft helps you plan your dream vacations with curated
              destinations, flights, and hotels. Your journey, our craft.
            </p>
          </div>

          {/* Quick Links (Fake data) */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Hotels
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Flights
                </a>
              </li>
              <li>
                <Link to="/admin" className="text-white text-decoration-none">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials (Fake data) */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p className="small mb-1">📍 123 Travel Street, Pune, India</p>
            <p className="small mb-1">📞 +91 98765 43210</p>
            <p className="small">✉️ support@tripcraft.com</p>
            <div className="d-flex gap-3 mt-2">
              <a href="#" className="text-white">
                🌐 Facebook
              </a>
              <a href="#" className="text-white">
                🐦 Twitter
              </a>
              <a href="#" className="text-white">
                📸 Instagram
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light" />
        <div className="text-center small">
          Made with <span style={{ color: "red" }}>❤️</span> by TripCraft ©
          {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
