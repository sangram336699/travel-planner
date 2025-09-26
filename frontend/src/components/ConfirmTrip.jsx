import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function ConfirmTrip() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10); // 10-second countdown

  useEffect(() => {
    const flightId = localStorage.getItem("lastBookedFlightId");
    const hotelId = localStorage.getItem("lastBookedHotelId");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const budgetId = localStorage.getItem("budgetId");
    const tripStartDate = localStorage.getItem("trip-start-date");
    const tripEndDate = localStorage.getItem("trip-end-date");

    if (!flightId || !hotelId) {
      alert("Please book your flight and hotel before confirming your trip.");
      navigate(!flightId ? "/flight-search" : "/hotel");
      return;
    }

    if (!user?.id || !budgetId || !tripStartDate || !tripEndDate) {
      alert("Missing necessary information to confirm the trip.");
      navigate("/flight-search");
      return;
    }

    const formatDate = (dateString) => {
      const options = { day: "2-digit", month: "short", year: "numeric" };
      return new Date(dateString).toLocaleDateString("en-GB", options);
    };

    const tripData = {
      flightId: Number(flightId),
      hotelId: Number(hotelId),
      userId: user.id,
      budgetId,
      tripStartDate: formatDate(tripStartDate),
      tripEndDate: formatDate(tripEndDate),
    };

    const confirmTrip = async () => {
      try {
        // Check existing hotel booking
        const hotelExists = await axios
          .get(`http://localhost:8080/hotel-bookings/budget/${budgetId}`)
          .then((res) => res.data.length > 0)
          .catch(() => false); // ignore errors if not found

        if (hotelExists) {
          await axios.delete(
            `http://localhost:8080/hotel-bookings/budget/${budgetId}`
          );
          console.log("Previous hotel bookings deleted.");
        }

        // Check existing flight booking
        const flightExists = await axios
          .get(`http://localhost:8080/flight-bookings/budget/${budgetId}`)
          .then((res) => res.data.length > 0)
          .catch(() => false);

        if (flightExists) {
          await axios.delete(
            `http://localhost:8080/flight-bookings/budget/${budgetId}`
          );
          console.log("Previous flight bookings deleted.");
        }

        // Check existing trip plan
        const tripExists = await axios
          .get(`http://localhost:8080/tripplans/budget/${budgetId}`)
          .then((res) => res.data.length > 0)
          .catch(() => false);

        if (tripExists) {
          await axios.delete(
            `http://localhost:8080/tripplans/budget/${budgetId}`
          );
        }

        // Save new trip plan
        await axios.post("http://localhost:8080/tripplans/", tripData);
        console.log("Trip plan created.");

        // Countdown redirect
        const redirectTimer = setInterval(() => {
          setCountdown((prev) => {
            if (prev === 1) {
              clearInterval(redirectTimer);
              navigate("/");
            }
            return prev - 1;
          });
        }, 1000);

        // Clear localStorage except user
        setTimeout(() => {
          localStorage.clear();
          localStorage.setItem("user", JSON.stringify(user));
          console.log("LocalStorage cleared except user after 20 seconds.");
        }, 20000);
      } catch (error) {
        console.error("Failed to confirm trip:", error);
        alert("Error confirming trip. Please try again.");
      }
    };

    confirmTrip();
  }, [navigate]);

  return (
    <>
      <Navbar />
      <main className="container pt-5 mt-5">
        <h2 className="text-center fw-bold mb-4">Trip Confirmation</h2>
        <div className="card p-4 text-center">
          <h3 className="fw-bold mb-3">Your Trip is Confirmed 🎉</h3>
          <p className="mt-3">
            Thank you for booking with us. You will be redirected to home in{" "}
            <span className="fw-bold">{countdown}</span> seconds.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
