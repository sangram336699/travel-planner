import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function DestinationList() {
  const [destinations, setDestinations] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const limit = 5; // number of destinations per page

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/destinations/?skip=${skip}&limit=${limit}`
        );
        setDestinations(res.data.allDestinations || []);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch destinations.");
      }
    };

    fetchDestinations();
  }, [skip, limit]);

  const handleDeleteDestination = async (id) => {
    if (!window.confirm("Are you sure you want to delete this destination?"))
      return;

    try {
      await axios.delete(`http://localhost:8080/destinations/${id}`);
      // refresh list after deletion
      const res = await axios.get(
        `http://localhost:8080/destinations/?skip=${skip}&limit=${limit}`
      );
      setDestinations(res.data.allDestinations || []);
      setTotal(res.data.total || 0);
      alert("Destination deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete destination.");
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
        <h1 className="text-center">List of Destinations</h1>
        <div className="d-flex justify-content-between mb-2">
          <Link to="/admin" className="btn btn-warning btn-sm">
            Home
          </Link>
          <Link to="/add-destination" className="btn btn-success btn-sm">
            Add Destination
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Location</th>
                <th>City</th>
                <th>Description</th>
                <th>Popular Spots</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {destinations.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No destinations found.
                  </td>
                </tr>
              ) : (
                destinations.map((dest) => (
                  <tr key={dest.id}>
                    <td>
                      <img
                        src={dest.backImage}
                        alt={dest.location}
                        style={{
                          width: "120px",
                          height: "90px",
                          objectFit: "cover",
                          borderRadius: "6px",
                        }}
                      />
                    </td>
                    <td>{dest.location}</td>
                    <td>{dest.city}</td>
                    <td>{dest.description}</td>
                    <td>{dest.popularSpots}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteDestination(dest.id)}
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
