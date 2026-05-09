package com.carrental.controller;

import com.carrental.dto.CarDTO;
import com.carrental.service.AvailabilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/availability")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AvailabilityController {
    
    @Autowired
    private AvailabilityService availabilityService;
    
    // Check available cars for specific date range
    @GetMapping("/check")
    public ResponseEntity<List<CarDTO>> checkAvailability(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        try {
            LocalDate start = LocalDate.parse(startDate);
            LocalDate end = LocalDate.parse(endDate);
            
            List<CarDTO> availableCars = availabilityService.getAvailableCars(start, end);
            return ResponseEntity.ok(availableCars);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        }
    }
}
