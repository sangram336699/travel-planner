package com.TripFinder.controller;

import com.TripFinder.dto.TripDto;
import com.TripFinder.entity.TripPlan;
import com.TripFinder.response.TripPlanResponse;
import com.TripFinder.service.TripPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/tripplans")
public class TripPlanController {

    @Autowired
    private TripPlanService tripPlanService;

    @GetMapping("/")
    public ResponseEntity<TripPlanResponse<TripPlan>> getAllTripPlans(
            @RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {

        List<TripPlan> allTrips = tripPlanService.getAllTripPlans();

        int fromIndex = Math.min(skip, allTrips.size());
        int toIndex = Math.min(skip + limit, allTrips.size());

        List<TripPlan> structuredList = allTrips.subList(fromIndex, toIndex);

        TripPlanResponse<TripPlan> response = new TripPlanResponse<>();
        response.setAllTrips(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allTrips.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getTripPlanById(@PathVariable int id) {
        Optional<TripPlan> tripPlan = tripPlanService.getTripPlanById(id);

        if (tripPlan.isEmpty()) {
            return new ResponseEntity<>("Trip plan not found", HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(tripPlan.get(), HttpStatus.OK);
    }

    @PostMapping("/")
    public ResponseEntity<TripPlan> createTripPlan(@RequestBody TripDto tripDto) {
        TripPlan tripPlan = tripPlanService.createTripPlan(tripDto);
        return new ResponseEntity<>(tripPlan, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTripPlan(@PathVariable int id) {
        Optional<TripPlan> existingTripPlan = tripPlanService.getTripPlanById(id);

        if (existingTripPlan.isEmpty()) {
            return new ResponseEntity<>("Trip plan not found", HttpStatus.NOT_FOUND);
        }

        tripPlanService.deleteTripPlanById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/budget/{budgetId}")
    public ResponseEntity<?> getTripPlansByBudgetId(@PathVariable String budgetId) {
        List<TripPlan> trips = tripPlanService.getTripPlansByBudgetId(budgetId);

        if (trips.isEmpty()) {
            return new ResponseEntity<>("No trips found for this budgetId", HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(trips, HttpStatus.OK);
    }

    @DeleteMapping("/budget/{budgetId}")
    public ResponseEntity<?> deleteTripPlansByBudgetId(@PathVariable String budgetId) {
        List<TripPlan> trips = tripPlanService.getTripPlansByBudgetId(budgetId);

        if (trips.isEmpty()) {
            return new ResponseEntity<>("No trips found for this budgetId", HttpStatus.NOT_FOUND);
        }

        tripPlanService.deleteTripPlansByBudgetId(budgetId);
        return new ResponseEntity<>("Trips deleted successfully for budgetId: " + budgetId, HttpStatus.NO_CONTENT);
    }

}
