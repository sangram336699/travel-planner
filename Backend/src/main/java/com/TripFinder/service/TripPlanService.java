package com.TripFinder.service;

import com.TripFinder.entity.TripPlan;
import com.TripFinder.dto.TripDto;

import java.util.List;
import java.util.Optional;

public interface TripPlanService {
    List<TripPlan> getAllTripPlans();

    List<TripPlan> getTripPlansByBudgetId(String budgetId);

    Optional<TripPlan> getTripPlanById(int id);

    TripPlan createTripPlan(TripDto tripDto);

    void deleteTripPlanById(int id);

    void deleteTripPlansByBudgetId(String budgetId);
}
