import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setIsLoggedIn(!!user);
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <header
        className="d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1697730041113-9fe2676516e3?q=80&w=874&auto-format&fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          position: "relative",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        ></div>

        <div className="position-relative">
          <h1 className="display-3 fw-bold">TripCraft</h1>
          <p className="lead">Journey • Adventure • Memories</p>
          {!isLoggedIn && (
            <Link to="/login" className="btn btn-warning btn-lg mt-3">
              Get Started
            </Link>
          )}
        </div>
      </header>

      <main>
        {/* Features Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center fw-bold mb-5 text-dark">
              Why Choose TripCraft?
            </h2>
            <div className="row g-4 text-center">
              {[
                "🌍 Explore destinations with ease",
                "✈️ Live flight updates",
                "📶 Offline access",
                "📧 Automatic Gmail scanning",
                "🗺️ Optimize your route",
                "💰 Cheap flight deals",
                "📎 Unlimited attachments",
                "📍 Export to Google Maps",
              ].map((feature, idx) => (
                <div key={idx} className="col-md-6 col-lg-3">
                  <div className="bg-white rounded shadow-sm p-4 h-100">
                    {feature}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-5 bg-primary text-white">
          <div className="container">
            <div className="row text-center">
              {[
                { value: "8M+", label: "Trips planned" },
                { value: "33K+", label: "Reviews" },
                { value: "4.9★", label: "App Store Rating" },
                { value: "4.7★", label: "Google Play Rating" },
              ].map((stat, idx) => (
                <div key={idx} className="col-md-3 col-sm-6 mb-4 mb-md-0">
                  <h2 className="fw-bold">{stat.value}</h2>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Carousel */}
        <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center fw-bold mb-4 text-dark">
              What Travelers Say
            </h2>
            <div
              id="reviewsCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
              data-bs-interval="5000"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <div
                    className="card mx-auto shadow-sm"
                    style={{ maxWidth: "700px" }}
                  >
                    <div className="card-body">
                      <h5 className="card-title">
                        ★★★★★ A Lifesaver for Family Trips!
                      </h5>
                      <p className="card-text">
                        "Planning a family vacation is usually a headache, but
                        TripCraft made it a breeze with its map visualization
                        and itinerary builder."
                      </p>
                      <p className="card-text">
                        <small className="text-muted">
                          – Jenna K., Chicago, IL
                        </small>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="carousel-item">
                  <div
                    className="card mx-auto shadow-sm"
                    style={{ maxWidth: "700px" }}
                  >
                    <div className="card-body">
                      <h5 className="card-title">
                        ★★★★★ Best Travel App Ever!
                      </h5>
                      <p className="card-text">
                        "From flights to hotels, everything is in one place. I
                        saved money and time. TripCraft is now my go-to app for
                        vacations."
                      </p>
                      <p className="card-text">
                        <small className="text-muted">
                          – Rajesh P., Mumbai, India
                        </small>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="carousel-item">
                  <div
                    className="card mx-auto shadow-sm"
                    style={{ maxWidth: "700px" }}
                  >
                    <div className="card-body">
                      <h5 className="card-title">
                        ★★★★★ Stress-free Honeymoon!
                      </h5>
                      <p className="card-text">
                        "TripCraft handled all our bookings and gave us the best
                        experience. It made our honeymoon trip stress-free and
                        memorable!"
                      </p>
                      <p className="card-text">
                        <small className="text-muted">
                          – Emily & John, London
                        </small>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Carousel controls */}
              <button
                className="carousel-control-prev text-dark"
                type="button"
                data-bs-target="#reviewsCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next text-dark"
                type="button"
                data-bs-target="#reviewsCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-5 bg-white text-dark">
          <div className="container text-center">
            <h2 className="fw-bold mb-4">About Us</h2>
            <p className="lead">
              TripCraft is your ultimate travel companion. We combine technology
              with wanderlust to make trip planning simple, fun, and affordable.
              Whether it's a solo trip, family vacation, or business journey,
              we’ve got you covered from start to finish.
            </p>
            <p>
              Our mission is to inspire and empower travelers worldwide by
              providing reliable, affordable, and innovative travel solutions.
              Join millions who trust TripCraft to turn their travel dreams into
              unforgettable memories.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
