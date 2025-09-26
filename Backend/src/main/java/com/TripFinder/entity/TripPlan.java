package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Entity
@Table(name = "trip_plans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TripPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int flightId;
    private int hotelId;
    private int userId;
    private String budgetId;

    private String tripPlannedDate; // Format: "14 Sep 2025"

    private String tripStartDate; // Format: "14 Sep 2025"
    private String tripEndDate; // Format: "14 Sep 2025"

    @PrePersist
    public void onCreate() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMM yyyy");
        this.tripPlannedDate = LocalDate.now().format(formatter);
    }
}
