package com.TripFinder.repository;

import com.TripFinder.entity.TripPlan;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TripPlanRepo extends JpaRepository<TripPlan, Integer> {
    List<TripPlan> findByBudgetId(String budgetId);

    void deleteByBudgetId(String budgetId);

}
