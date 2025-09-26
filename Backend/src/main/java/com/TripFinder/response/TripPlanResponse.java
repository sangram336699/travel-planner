package com.TripFinder.response;

import lombok.Data;
import java.util.List;

@Data
public class TripPlanResponse<T> {
    private List<T> allTrips;
    private int skip;
    private int limit;
    private int total;
}
