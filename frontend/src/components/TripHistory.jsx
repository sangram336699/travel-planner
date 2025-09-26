import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function TripHistory() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTripHistory = async () => {
      try {
        // 1. Fetch all trip plans
        const tripRes = await axios.get("http://localhost:8080/tripplans/");
        const allTrips = tripRes.data.allTrips || [];

        // 2. Fetch all flight bookings
        const flightRes = await axios.get(
          "http://localhost:8080/flight-bookings/"
        );
        const flights = flightRes.data.allBookings || [];

        // 3. Fetch all hotel bookings
        const hotelRes = await axios.get(
          "http://localhost:8080/hotel-bookings/"
        );
        const hotels = hotelRes.data.allBookings || [];

        // 4. Fetch all expenses
        const expenseRes = await axios.get("http://localhost:8080/expenses/");
        const expenses = expenseRes.data.allExpenses || [];

        // 5. Merge data for table
        const tripData = allTrips.map((trip) => {
          // Find the specific flight booking for this trip
          const flight =
            flights.find(
              (f) =>
                f.flightId === trip.flightId && f.budgetId === trip.budgetId
            ) || {};

          // Find the specific hotel booking for this trip
          const hotel =
            hotels.find(
              (h) => h.hotelId === trip.hotelId && h.budgetId === trip.budgetId
            ) || {};

          // Find expense for this budget
          const expenseForBudget =
            expenses.find((e) => e.budgetId === trip.budgetId) || {};

          return {
            id: trip.id,
            tripPlannedDate: trip.tripPlannedDate,
            tripStartDate: trip.tripStartDate,
            tripEndDate: trip.tripEndDate,
            flightName: flight.flightName || "-",
            hotelName: hotel.hotelName || "-",
            mainBudget: expenseForBudget.mainBudget || 0,
            totalSpent: expenseForBudget.totalSpent || 0,
            balance: expenseForBudget.savings || 0,
          };
        });

        setTrips(tripData);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch trip history:", error);
        setLoading(false);
      }
    };

    fetchTripHistory();
  }, []);

  if (loading)
    return <p className="text-center mt-5">Loading trip history...</p>;

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2 className="text-center mb-4 pt-4">Trip History</h2>
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Trip Planned Date</th>
                <th>Trip Start Date</th>
                <th>Trip End Date</th>
                <th>Flight Name</th>
                <th>Hotel Name</th>
                <th>Main Budget</th>
                <th>Total Spent</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((trip) => (
                <tr key={trip.id}>
                  <td>{trip.tripPlannedDate}</td>
                  <td>{trip.tripStartDate}</td>
                  <td>{trip.tripEndDate}</td>
                  <td>{trip.flightName}</td>
                  <td>{trip.hotelName}</td>
                  <td>{trip.mainBudget}</td>
                  <td>{trip.totalSpent}</td>
                  <td>{trip.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
