package com.carrental.controller;

import com.carrental.dto.CarDTO;
import com.carrental.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CarController {
    
    @Autowired
    private CarService carService;
    
    // Get all cars
    @GetMapping("/all")
    public ResponseEntity<List<CarDTO>> getAllCars() {
        try {
            List<CarDTO> cars = carService.getAllCars();
            return ResponseEntity.ok(cars);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // Get car by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getCarById(@PathVariable Long id) {
        try {
            CarDTO car = carService.getCarById(id);
            return ResponseEntity.ok(car);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
    
    // Add new car (Admin only)
    @PostMapping("/add")
    public ResponseEntity<?> addCar(@RequestBody Map<String, Object> request) {
        try {
            String name = (String) request.get("name");
            String model = (String) request.get("model");
            String type = (String) request.get("type");
            Double pricePerDay = ((Number) request.get("pricePerDay")).doubleValue();
            String licensePlate = (String) request.get("licensePlate");
            Integer year = ((Number) request.get("year")).intValue();
            
            CarDTO car = carService.addCar(name, model, type, pricePerDay, licensePlate, year);
            return ResponseEntity.status(HttpStatus.CREATED).body(car);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    // Update car (Admin only)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCar(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String name = (String) request.get("name");
            String model = (String) request.get("model");
            String type = (String) request.get("type");
            Double pricePerDay = ((Number) request.get("pricePerDay")).doubleValue();
            String licensePlate = (String) request.get("licensePlate");
            Integer year = ((Number) request.get("year")).intValue();
            
            CarDTO car = carService.updateCar(id, name, model, type, pricePerDay, licensePlate, year);
            return ResponseEntity.ok(car);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    // Delete car (Admin only)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCar(@PathVariable Long id) {
        try {
            carService.deleteCar(id);
            Map<String, String> success = new HashMap<>();
            success.put("message", "Car deleted successfully");
            return ResponseEntity.ok(success);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
}
