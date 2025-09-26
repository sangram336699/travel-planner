package com.TripFinder.service;

import com.TripFinder.entity.Destination;

import java.util.List;
import java.util.Optional;

public interface DestinationService {
    List<Destination> getAllDestinations();
    Optional<Destination> getDestinationById(int id);
    Destination saveDestination(Destination destination);
    void deleteDestinationById(int id);

    // ✅ New method for city-wise fetch
    List<Destination> getDestinationsByCity(String city);
}
