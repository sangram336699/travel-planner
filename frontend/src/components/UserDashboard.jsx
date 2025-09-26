import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function UserDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    // 🔹 Check if user exists and is not admin
    if (!user) {
      navigate("/login"); // redirect if not a regular user
    }
  }, [navigate]);

  const goToPage = (path) => {
    navigate(path);
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-5">User Dashboard</h1>
        <div className="row g-4">
          {/* Planned Trips */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">Planned Trips</h4>
                <p className="card-text">
                  View and manage your upcoming trips.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/trip-history")}
                >
                  View Trips
                </button>
              </div>
            </div>
          </div>

          {/* Budgets */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">Budgets</h4>
                <p className="card-text">Set and track your travel budgets.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/budgets")}
                >
                  View Budgets
                </button>
              </div>
            </div>
          </div>

          {/* My Account */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow h-100 text-center">
              <div className="card-body d-flex flex-column justify-content-between">
                <h4 className="card-title">My Account</h4>
                <p className="card-text">
                  Update your profile and account settings.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => goToPage("/my-account")}
                >
                  Manage Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
