package com.TripFinder.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TripDto {
    private Long flightId;
    private Long hotelId;
    private int userId;
    private String budgetId;
    private String tripStartDate; // Format: "14 Sep 2025"
    private String tripEndDate; // Format: "14 Sep 2025"
}
