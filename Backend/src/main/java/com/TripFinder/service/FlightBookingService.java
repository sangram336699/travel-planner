package com.TripFinder.service;

import com.TripFinder.entity.FlightBooking;
import com.TripFinder.dto.FlightBookingDTO;

import java.util.List;
import java.util.Optional;

public interface FlightBookingService {
    List<FlightBooking> getAllBookings();

    List<FlightBooking> getBookingsByBudgetId(String budgetId);

    Optional<FlightBooking> getBookingById(Long id);

    FlightBooking saveBooking(FlightBookingDTO bookingDTO);

    FlightBooking saveBookingEntity(FlightBooking booking); // For updates

    void deleteBookingById(Long id);

    void deleteBookingsByBudgetId(String budgetId);

}
