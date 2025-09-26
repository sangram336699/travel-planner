import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function HotelList() {
  const [hotels, setHotels] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const limit = 5; // fixed page size

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/hotels/?skip=${skip}&limit=${limit}`
        );
        setHotels(res.data.allHotels || []);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch hotels.");
      }
    };

    fetchHotels();
  }, [skip, limit]);

  const handleDeleteHotel = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;

    try {
      await axios.delete(`http://localhost:8080/hotels/${id}`);
      // refresh list after deletion
      const res = await axios.get(
        `http://localhost:8080/hotels/?skip=${skip}&limit=${limit}`
      );
      setHotels(res.data.allHotels || []);
      setTotal(res.data.total || 0);
      alert("Hotel deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete hotel.");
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
        <h1 className="text-center mb-4">List of Hotels</h1>
        <div className="d-flex justify-content-between mb-2">
          <Link to="/admin" className="btn btn-warning btn-sm">
            Home
          </Link>
          <Link to="/add-hotel" className="btn btn-success btn-sm">
            Add Hotel
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Hotel Name</th>
                <th>City</th>
                <th>Rent (₹)</th>
                <th>Ratings</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {hotels.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center">
                    No hotels found.
                  </td>
                </tr>
              ) : (
                hotels.map((hotel) => (
                  <tr key={hotel.id}>
                    <td>
                      <img
                        src={hotel.imageUrl}
                        alt={hotel.hotelName}
                        style={{
                          width: "120px",
                          height: "90px",
                          objectFit: "cover",
                          borderRadius: "6px",
                        }}
                      />
                    </td>
                    <td>{hotel.hotelName}</td>
                    <td>{hotel.city}</td>
                    <td>₹{hotel.rent?.toFixed(2)}</td>
                    <td>{hotel.ratings}</td>
                    <td>{hotel.phone}</td>
                    <td>{hotel.email}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteHotel(hotel.id)}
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

        {/* Pagination Controls */}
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
