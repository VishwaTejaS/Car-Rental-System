package com.carrental.service;

import com.carrental.dto.UserDTO;
import com.carrental.model.User;
import com.carrental.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    // Register a new customer
    public UserDTO registerCustomer(String name, String email, String password, String phone) {
        // Check if user already exists
        Optional<User> existingUser = userRepository.findByEmail(email);
        if (existingUser.isPresent()) {
            throw new RuntimeException("User with this email already exists!");
        }
        
        // Create new customer
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(password); // In production, use proper password encoding
        user.setPhone(phone);
        user.setRole("CUSTOMER");
        
        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }

    // Register a new admin
    public UserDTO registerAdmin(String name, String email, String password, String phone) {
        // Check if user already exists
        Optional<User> existingUser = userRepository.findByEmail(email);
        if (existingUser.isPresent()) {
            throw new RuntimeException("User with this email already exists!");
        }
        
        // Create new admin
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(password); // In production, use proper password encoding
        user.setPhone(phone);
        user.setRole("ADMIN");
        
        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }
    
    // Login for customer
    public UserDTO loginCustomer(String email, String password) {
        Optional<User> user = userRepository.findByEmailAndRole(email, "CUSTOMER");
        
        if (user.isEmpty()) {
            throw new RuntimeException("Customer not found!");
        }
        
        User foundUser = user.get();
        if (!foundUser.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password!");
        }
        
        return convertToDTO(foundUser);
    }
    
    // Login for admin
    public UserDTO loginAdmin(String email, String password) {
        Optional<User> user = userRepository.findByEmailAndRole(email, "ADMIN");
        
        if (user.isEmpty()) {
            throw new RuntimeException("Admin not found!");
        }
        
        User foundUser = user.get();
        if (!foundUser.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password!");
        }
        
        return convertToDTO(foundUser);
    }
    
    // Convert User to UserDTO
    private UserDTO convertToDTO(User user) {
        return new UserDTO(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getPhone(),
            user.getRole()
        );
    }
}
