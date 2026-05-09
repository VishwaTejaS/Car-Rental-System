package com.carrental.service;

import com.carrental.dto.CarDTO;
import com.carrental.model.Car;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CarService {
    
    @Autowired
    private CarRepository carRepository;
    
    // Get all cars
    public List<CarDTO> getAllCars() {
        return carRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    // Get car by ID
    public CarDTO getCarById(Long id) {
        Car car = carRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Car not found!"));
        return convertToDTO(car);
    }
    
    // Add new car
    public CarDTO addCar(String name, String model, String type, Double pricePerDay, 
                        String licensePlate, Integer year) {
        // Check if license plate already exists
        if (carRepository.findByLicensePlate(licensePlate).isPresent()) {
            throw new RuntimeException("Car with this license plate already exists!");
        }
        
        Car car = new Car();
        car.setName(name);
        car.setModel(model);
        car.setType(type);
        car.setPricePerDay(pricePerDay);
        car.setLicensePlate(licensePlate);
        car.setYear(year);
        car.setAvailable(true);
        
        Car savedCar = carRepository.save(car);
        return convertToDTO(savedCar);
    }
    
    // Update car
    public CarDTO updateCar(Long id, String name, String model, String type, 
                           Double pricePerDay, String licensePlate, Integer year) {
        Car car = carRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Car not found!"));
        
        car.setName(name);
        car.setModel(model);
        car.setType(type);
        car.setPricePerDay(pricePerDay);
        car.setLicensePlate(licensePlate);
        car.setYear(year);
        
        Car updatedCar = carRepository.save(car);
        return convertToDTO(updatedCar);
    }
    
    // Delete car
    public void deleteCar(Long id) {
        Car car = carRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Car not found!"));
        carRepository.delete(car);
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
            car.getAvailable()
        );
    }
}
