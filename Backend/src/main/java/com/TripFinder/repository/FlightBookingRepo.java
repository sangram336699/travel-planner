package com.TripFinder.repository;

import com.TripFinder.entity.FlightBooking;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FlightBookingRepo extends JpaRepository<FlightBooking, Long> {
    List<FlightBooking> findByBudgetId(String budgetId);

    void deleteBookingsByBudgetId(String budgetId);

    void deleteByBudgetId(String budgetId);

}
