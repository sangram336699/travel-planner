package com.TripFinder.repository;

import com.TripFinder.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HotelRepo extends JpaRepository<Hotel, Integer> {
    // Custom query to fetch hotels by city (ignoring case and trimming)
    List<Hotel> findByCityIgnoreCase(String city);
}
