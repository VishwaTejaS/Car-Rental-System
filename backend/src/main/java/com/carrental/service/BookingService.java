package com.carrental.service;

import com.carrental.dto.BookingDTO;
import com.carrental.model.Booking;
import com.carrental.model.Car;
import com.carrental.model.User;
import com.carrental.repository.BookingRepository;
import com.carrental.repository.CarRepository;
import com.carrental.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private CarRepository carRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    // Get all bookings
    public List<BookingDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    // Get bookings for a customer
    public List<BookingDTO> getCustomerBookings(Long customerId) {
        return bookingRepository.findByCustomerId(customerId).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    // Get bookings for a car
    public List<BookingDTO> getCarBookings(Long carId) {
        return bookingRepository.findByCarId(carId).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    // Check availability for a car on specific dates
    public boolean isCarAvailable(Long carId, LocalDate startDate, LocalDate endDate) {
        List<Booking> conflictingBookings = bookingRepository.findConflictingBookings(carId, startDate, endDate);
        return conflictingBookings.isEmpty();
    }
    
    // Create a new booking
    public BookingDTO createBooking(Long carId, Long customerId, LocalDate startDate, LocalDate endDate) {
        // Validate dates
        if (startDate.isAfter(endDate) || startDate.isEqual(endDate)) {
            throw new RuntimeException("Start date must be before end date!");
        }
        
        if (startDate.isBefore(LocalDate.now())) {
            throw new RuntimeException("Start date cannot be in the past!");
        }
        
        // Check car exists
        Car car = carRepository.findById(carId)
            .orElseThrow(() -> new RuntimeException("Car not found!"));
        
        // Check customer exists
        User customer = userRepository.findById(customerId)
            .orElseThrow(() -> new RuntimeException("Customer not found!"));
        
        // Check availability
        if (!isCarAvailable(carId, startDate, endDate)) {
            throw new RuntimeException("Car is not available for selected dates!");
        }
        
        // Calculate total price
        long days = ChronoUnit.DAYS.between(startDate, endDate);
        Double totalPrice = car.getPricePerDay() * days;
        
        // Create booking
        Booking booking = new Booking();
        booking.setCar(car);
        booking.setCustomer(customer);
        booking.setStartDate(startDate);
        booking.setEndDate(endDate);
        booking.setTotalPrice(totalPrice);
        booking.setStatus("ACTIVE");
        
        Booking savedBooking = bookingRepository.save(booking);
        return convertToDTO(savedBooking);
    }
    
    // Cancel booking
    public BookingDTO cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new RuntimeException("Booking not found!"));
        
        if (!booking.getStatus().equals("ACTIVE")) {
            throw new RuntimeException("Only active bookings can be cancelled!");
        }
        
        // Check if booking hasn't started yet
        if (LocalDate.now().isAfter(booking.getStartDate())) {
            throw new RuntimeException("Cannot cancel a booking that has already started!");
        }
        
        booking.setStatus("CANCELLED");
        Booking updatedBooking = bookingRepository.save(booking);
        return convertToDTO(updatedBooking);
    }
    
    // Mark booking as completed (admin/system operation)
    public BookingDTO completeBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new RuntimeException("Booking not found!"));
        
        booking.setStatus("COMPLETED");
        Booking updatedBooking = bookingRepository.save(booking);
        return convertToDTO(updatedBooking);
    }
    
    // Convert Booking to BookingDTO
    private BookingDTO convertToDTO(Booking booking) {
        return new BookingDTO(
            booking.getId(),
            booking.getCar().getId(),
            booking.getCar().getName(),
            booking.getCar().getModel(),
            booking.getCustomer().getId(),
            booking.getCustomer().getName(),
            booking.getCustomer().getEmail(),
            booking.getStartDate(),
            booking.getEndDate(),
            booking.getTotalPrice(),
            booking.getStatus()
        );
    }
}
