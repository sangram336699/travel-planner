import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("selectedCity");
    setUser(null);
    navigate("/login");
  };

  const isAdmin = user?.email === "admin@gmail.com";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          TripCraft
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                🏠 Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/plan-trip">
                🗺️ Plan Trip
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/itinerary">
                🗓️ Itinerary
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/flight-search">
                ✈️ Flights
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/hotel">
                🏨 Hotels
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/expense-tracker">
                💰 Expenses
              </Link>
            </li>

            {/* Show User/Admin link only if user is logged in */}
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to={isAdmin ? "/admin" : "/user"}>
                  {isAdmin ? "🛠️ Admin" : "👤 User"}
                </Link>
              </li>
            )}

            {/* Show Logout button only if user is logged in */}
            {user && (
              <li className="nav-item">
                <button
                  className="nav-link btn btn-dark text-light"
                  style={{ textDecoration: "none" }}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
