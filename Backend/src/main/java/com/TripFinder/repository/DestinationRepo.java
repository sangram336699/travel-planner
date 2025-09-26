package com.TripFinder.repository;

import com.TripFinder.entity.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DestinationRepo extends JpaRepository<Destination, Integer> {
    List<Destination> findByCityIgnoreCase(String city);
}
