package com.TripFinder.serviceImpl;

import com.TripFinder.dto.TripDto;
import com.TripFinder.entity.TripPlan;
import com.TripFinder.repository.TripPlanRepo;
import com.TripFinder.service.TripPlanService;

import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TripPlanServiceImpl implements TripPlanService {

    @Autowired
    private TripPlanRepo tripPlanRepo;

    @Override
    public List<TripPlan> getAllTripPlans() {
        return tripPlanRepo.findAll();
    }

    @Override
    public Optional<TripPlan> getTripPlanById(int id) {
        return tripPlanRepo.findById(id);
    }

    @Override
    public List<TripPlan> getTripPlansByBudgetId(String budgetId) {
        return tripPlanRepo.findByBudgetId(budgetId);
    }

    @Override
    public TripPlan createTripPlan(TripDto tripDto) {
        TripPlan tripPlan = new TripPlan();
        tripPlan.setFlightId(tripDto.getFlightId().intValue());
        tripPlan.setHotelId(tripDto.getHotelId().intValue());
        tripPlan.setUserId(tripDto.getUserId());
        tripPlan.setBudgetId(tripDto.getBudgetId());
        tripPlan.setTripStartDate(tripDto.getTripStartDate());
        tripPlan.setTripEndDate(tripDto.getTripEndDate());

        return tripPlanRepo.save(tripPlan);
    }

    @Override
    public void deleteTripPlanById(int id) {
        tripPlanRepo.deleteById(id);
    }

    @Override
    @Transactional
    public void deleteTripPlansByBudgetId(String budgetId) {
        tripPlanRepo.deleteByBudgetId(budgetId);
    }

}
