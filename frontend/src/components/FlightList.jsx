import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function FlightList() {
  const [flights, setFlights] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const limit = 5; // fixed page size

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/flights/?skip=${skip}&limit=${limit}`
        );
        setFlights(res.data.allFlights || []);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch flights.");
      }
    };

    fetchFlights();
  }, [skip, limit]);

  const handleDeleteFlight = async (id) => {
    if (!window.confirm("Are you sure you want to delete this flight?")) return;

    try {
      await axios.delete(`http://localhost:8080/flights/${id}`);
      // refresh after deletion
      const res = await axios.get(
        `http://localhost:8080/flights/?skip=${skip}&limit=${limit}`
      );
      setFlights(res.data.allFlights || []);
      setTotal(res.data.total || 0);
      alert("Flight deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete flight.");
    }
  };

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(skip / limit) + 1;

  const goToPage = (page) => {
    setSkip((page - 1) * limit);
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-4">List of Flights</h1>
        <div className="d-flex justify-content-between mb-2">
          <Link to="/admin" className="btn btn-warning btn-sm">
            Home
          </Link>
          <Link to="/add-flight" className="btn btn-success btn-sm">
            Add Flight
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table table-hover table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Flight Name</th>
                <th>From</th>
                <th>To</th>
                <th>Departure Time</th>
                <th>Arrival Time</th>
                <th>Economy (₹)</th>
                <th>Premium Economy (₹)</th>
                <th>Business (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {flights.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center">
                    No flights found.
                  </td>
                </tr>
              ) : (
                flights.map((flight) => (
                  <tr key={flight.id}>
                    <td>{flight.flightName}</td>
                    <td>{flight.fromCity}</td>
                    <td>{flight.toCity}</td>
                    <td>{new Date(flight.departureTime).toLocaleString()}</td>
                    <td>{new Date(flight.arrivalTime).toLocaleString()}</td>
                    <td>₹{flight.economyPrice?.toFixed(2)}</td>
                    <td>₹{flight.premiumEconomyPrice?.toFixed(2)}</td>
                    <td>₹{flight.businessPrice?.toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteFlight(flight.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4">
            <nav>
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => goToPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                </li>

                {[...Array(totalPages)].map((_, index) => (
                  <li
                    key={index}
                    className={`page-item ${
                      currentPage === index + 1 ? "active" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => goToPage(index + 1)}
                    >
                      {index + 1}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => goToPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
