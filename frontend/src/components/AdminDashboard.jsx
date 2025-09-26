import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    // 🔹 Check if user exists and is admin
    if (!user || user.role !== "admin") {
      navigate("/login"); // redirect if not admin
    }
  }, [navigate]);

  const goToPage = (path) => {
    navigate(path);
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-5">Admin Dashboard</h1>
        <div className="row g-4">
          {/* Destinations */}
          <div className="col-md-6 col-lg-3 ">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">Destinations</h4>
                <p className="card-text">View and manage travel destinations.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/destinations")}
                >
                  View Destinations
                </button>
              </div>
            </div>
          </div>

          {/* Hotels */}
          <div className="col-md-6 col-lg-3">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">Hotels</h4>
                <p className="card-text">Manage hotel listings and details.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/hotels")}
                >
                  View Hotels
                </button>
              </div>
            </div>
          </div>

          {/* Flights */}
          <div className="col-md-6 col-lg-3">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">Flights</h4>
                <p className="card-text">Manage flight routes and pricing.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/flights")}
                >
                  View Flights
                </button>
              </div>
            </div>
          </div>

          {/* Users */}
          <div className="col-md-6 col-lg-3">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">Users</h4>
                <p className="card-text">Manage registered users.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/users")}
                >
                  View Users
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
