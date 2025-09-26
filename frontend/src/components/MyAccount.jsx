import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function MyAccount() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null); // start as null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    const loggedInEmail = user ? JSON.parse(user).email : null;

    if (!loggedInEmail) {
      navigate("/login");
      return;
    }

    // Fetch user info from backend
    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:8080/users/"); // API returns { allUsers: [...] }
        const users = response.data.allUsers; // access the array inside allUsers
        const currentUser = users.find((u) => u.email === loggedInEmail);
        if (currentUser) {
          setUser(currentUser);
        } else {
          setError("User not found.");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch user info. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container my-5 text-center">
          <h4>Loading your account details...</h4>
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container my-5 text-center text-danger">
          <h4>{error}</h4>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container my-5 pt-4">
        <h2 className="mb-4">My Account</h2>
        <div className="card shadow p-4">
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name:</label>
            <p className="form-control-plaintext">{user.fullName}</p>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Email:</label>
            <p className="form-control-plaintext">{user.email}</p>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Phone:</label>
            <p className="form-control-plaintext">{user.phone}</p>
          </div>
        </div>
      </div>
    </>
  );
}
