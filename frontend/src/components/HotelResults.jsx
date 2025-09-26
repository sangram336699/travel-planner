import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function HotelResults() {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");
  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkin");
  const checkOut = searchParams.get("checkout");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:8080/hotels/city/${destination}`)
      .then((response) => {
        // ✅ API returns { allHotels: [...], skip, limit, total }
        const cityHotels = response.data.allHotels || [];
        setHotels(cityHotels);
        setCity(destination);
      })
      .catch((error) => {
        console.error("Error fetching hotels:", error);
        setHotels([]);
        setCity(destination);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [destination]);

  const handleViewDeal = (hotel) => {
    const query = new URLSearchParams({
      hotelId: hotel.id,
      city: city,
      checkIn: checkIn,
      checkOut: checkOut,
    }).toString();

    navigate(`/hotel-confirm?${query}`);
  };

  return (
    <div>
      <Navbar />
      <main className="container mb-5" style={{ marginTop: "80px" }}>
        <section className="pt-2">
          <h2 className="fw-bold fs-2 mb-2 text-center">
            {loading
              ? "Loading Hotels..."
              : hotels.length > 0
              ? `${hotels.length} Hotels found in ${city}`
              : `No hotels found in ${city}`}
          </h2>

          <div className="row g-4">
            {hotels.map((hotel) => (
              <div className="col-md-6 col-lg-4 col-xl-3" key={hotel.id}>
                <div className="card hotel-card h-100 shadow-sm border rounded-4 position-relative">
                  <img
                    src={hotel.imageUrl}
                    className="card-img-top"
                    alt={hotel.hotelName}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="star-rating position-absolute top-0 start-0 bg-warning text-white px-2 py-1 rounded-end">
                    <i className="fas fa-star me-1"></i> {hotel.ratings}
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{hotel.hotelName}</h5>
                    <p className="card-text text-muted">
                      <i className="fas fa-map-marker-alt me-1"></i>{" "}
                      {hotel.city}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <div>
                        <span className="fw-bold fs-5 text-primary">
                          ₹{hotel.rent}
                        </span>
                        <span className="text-muted small"> / Day</span>
                      </div>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleViewDeal(hotel)}
                      >
                        View Deal
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
