package com.carrental.service;

import com.carrental.dto.CarDTO;
import com.carrental.model.Car;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AvailabilityService {
    
    @Autowired
    private CarRepository carRepository;
    
    @Autowired
    private BookingService bookingService;
    
    // Get available cars for specific date range
    public List<CarDTO> getAvailableCars(LocalDate startDate, LocalDate endDate) {
        // Get all cars
        List<Car> allCars = carRepository.findAll();
        
        // Filter cars that are available for the given date range
        return allCars.stream()
            .filter(car -> bookingService.isCarAvailable(car.getId(), startDate, endDate))
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    // Convert Car to CarDTO
    private CarDTO convertToDTO(Car car) {
        return new CarDTO(
            car.getId(),
            car.getName(),
            car.getModel(),
            car.getType(),
            car.getPricePerDay(),
            car.getLicensePlate(),
            car.getYear(),
            true // Mark as available for the checked dates
        );
    }
}
