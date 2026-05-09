# Car Rental System - Backend Documentation

## Overview

Spring Boot REST API with layered architecture (Controller → Service → Repository → Database)

## Architecture

```
HTTP Request
    ↓
Controller (Request handling, validation)
    ↓
Service (Business logic, calculations)
    ↓
Repository (Database queries)
    ↓
Database (Data persistence)
    ↓
Response (JSON)
```

## Components

### Core Classes

#### Models (Entities)
- `User.java` - Customer and Admin users
- `Car.java` - Vehicle information
- `Booking.java` - Reservation records

#### DTOs (Data Transfer Objects)
- `UserDTO.java` - User response format
- `CarDTO.java` - Car response format
- `BookingDTO.java` - Booking response format

#### Repositories (Database Layer)
- `UserRepository.java` - User queries
- `CarRepository.java` - Car queries
- `BookingRepository.java` - Booking queries with complex searches

#### Services (Business Logic)
- `AuthService.java` - Authentication logic
- `CarService.java` - Car management
- `BookingService.java` - Booking operations & availability checking
- `AvailabilityService.java` - Date range availability checks

#### Controllers (API Endpoints)
- `AuthController.java` - /api/auth/*
- `CarController.java` - /api/cars/*
- `BookingController.java` - /api/bookings/*
- `AvailabilityController.java` - /api/availability/*

## Building

```bash
# Build without running tests
mvn clean package -DskipTests

# Build with all tests
mvn clean package

# Clean only
mvn clean
```

## Running

```bash
# Using Maven plugin
mvn spring-boot:run

# Using JAR file
java -jar target/car-rental-system-1.0.0.jar

# Specify custom port
java -jar target/car-rental-system-1.0.0.jar --server.port=8081
```

## Configuration

Edit `src/main/resources/application.properties`:

```properties
# Server Port
server.port=8080

# Database Connection
spring.datasource.url=jdbc:mysql://localhost:3306/Car_Rental_System
spring.datasource.username=root
spring.datasource.password=HeMa@1516

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false

# Logging
logging.level.com.carrental=DEBUG
```

## Database Schema

### Users Table
```
id (PK) → Auto-increment
name → String, NOT NULL
email → String, UNIQUE, NOT NULL
password → String, NOT NULL
phone → String
role → String, NOT NULL (CUSTOMER/ADMIN)
created_at → Timestamp
updated_at → Timestamp
```

### Cars Table
```
id (PK) → Auto-increment
name → String, NOT NULL
model → String, NOT NULL
type → String, NOT NULL
price_per_day → Double, NOT NULL
license_plate → String, UNIQUE, NOT NULL
year → Integer, NOT NULL
available → Boolean, DEFAULT TRUE
created_at → Timestamp
updated_at → Timestamp
```

### Bookings Table
```
id (PK) → Auto-increment
car_id (FK) → References cars.id
customer_id (FK) → References users.id
start_date → Date, NOT NULL
end_date → Date, NOT NULL
total_price → Double, NOT NULL
status → String, NOT NULL (ACTIVE/COMPLETED/CANCELLED)
created_at → Timestamp
updated_at → Timestamp
```

## Key Services Explained

### AuthService
- **registerCustomer()** - Create new customer account
- **loginCustomer()** - Validate customer credentials
- **loginAdmin()** - Validate admin credentials

### CarService
- **getAllCars()** - Fetch all cars with details
- **getCarById()** - Get specific car
- **addCar()** - Create new car (Admin)
- **updateCar()** - Modify car details (Admin)
- **deleteCar()** - Remove car from inventory (Admin)

### BookingService
- **createBooking()** - Reserve a car
  - Validates dates
  - Checks availability
  - Calculates total price
- **cancelBooking()** - Cancel active reservation
- **getCustomerBookings()** - Get user's bookings
- **isCarAvailable()** - Check availability for dates

Key logic:
```java
// Days calculation
long days = ChronoUnit.DAYS.between(startDate, endDate);

// Total price calculation
Double totalPrice = car.getPricePerDay() * days;

// Conflict detection - overlapping bookings
SELECT b FROM Booking b 
WHERE car_id = ? AND status = 'ACTIVE' 
AND NOT (end_date < startDate OR start_date > endDate)
```

### AvailabilityService
- **getAvailableCars()** - Filter cars for date range
- Returns only cars with no conflicting bookings

## API Response Examples

### Login Response
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "test@customer.com",
  "phone": "555-0101",
  "role": "CUSTOMER"
}
```

### Car Response
```json
{
  "id": 1,
  "name": "Toyota",
  "model": "Camry",
  "type": "sedan",
  "pricePerDay": 59.99,
  "licensePlate": "ABC123",
  "year": 2023,
  "available": true
}
```

### Booking Response
```json
{
  "id": 1,
  "carId": 1,
  "carName": "Toyota",
  "carModel": "Camry",
  "customerId": 2,
  "customerName": "Jane Smith",
  "customerEmail": "jane@customer.com",
  "startDate": "2024-01-20",
  "endDate": "2024-01-25",
  "totalPrice": 299.95,
  "status": "ACTIVE"
}
```

## Error Handling

All endpoints return:
- **200 OK** - Success
- **201 Created** - Resource created
- **400 Bad Request** - Validation error
- **401 Unauthorized** - Auth failure
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server error

Error Response Format:
```json
{
  "error": "Error message describing what went wrong"
}
```

## Testing Endpoints

### Using cURL

```bash
# Get all cars
curl http://localhost:8080/api/cars/all

# Login
curl -X POST http://localhost:8080/api/auth/login-customer \
  -H "Content-Type: application/json" \
  -d '{"email":"test@customer.com","password":"password123"}'

# Create booking
curl -X POST http://localhost:8080/api/bookings/create \
  -H "Content-Type: application/json" \
  -d '{
    "carId": 1,
    "customerId": 2,
    "startDate": "2024-01-20",
    "endDate": "2024-01-25"
  }'

# Check availability
curl "http://localhost:8080/api/availability/check?startDate=2024-01-20&endDate=2024-01-25"
```

### Using Postman

1. Create new requests
2. Set method (GET/POST/PUT/DELETE)
3. Set URL
4. Add headers: `Content-Type: application/json`
5. Add request body (JSON)
6. Send request

## Extension Ideas

To enhance the backend:

1. **Authentication**
   - Add Spring Security
   - Implement JWT tokens
   - Password hashing with BCrypt

2. **Validation**
   - Add @Valid annotations
   - Custom validators
   - Input sanitization

3. **Error Handling**
   - Global exception handler
   - Custom exception classes
   - Better error messages

4. **Features**
   - Payment integration
   - Email notifications
   - Booking history analytics
   - Car maintenance tracking
   - Driver's license verification

5. **Performance**
   - Caching with Redis
   - Database query optimization
   - Pagination for large datasets
   - Rate limiting

6. **Testing**
   - Unit tests with JUnit
   - Integration tests
   - API tests with REST Assured
   - Load testing

## Debugging

### Enable Debug Logging

In `application.properties`:
```properties
logging.level.com.carrental=DEBUG
logging.level.org.springframework.web=DEBUG
logging.level.org.hibernate=DEBUG
```

### View SQL Queries

In `application.properties`:
```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

### Check Database

```bash
mysql -u root -p
USE Car_Rental_System;
SELECT * FROM bookings;
```

## Deployment

### Build for Production
```bash
mvn clean package -DskipTests
```

### Run JAR with Memory Settings
```bash
java -Xmx512m -Xms256m -jar target/car-rental-system-1.0.0.jar
```

### Docker Deployment
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/*.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## Dependencies

Key dependencies in pom.xml:
- **spring-boot-starter-web** - Web framework
- **spring-boot-starter-data-jpa** - Database ORM
- **mysql-connector-java** - MySQL driver
- **lombok** - Code generation
- **spring-boot-starter-test** - Testing framework

## Common Issues

### Issue: Queries not returning results
**Solution:** Check SQL syntax, verify foreign key relationships

### Issue: Dates not calculated correctly
**Solution:** Ensure YYYY-MM-DD format, check timezone settings

### Issue: Password validation failing
**Solution:** Passwords are stored as plain text; use BCrypt for production

### Issue: CORS error in frontend
**Solution:** @CrossOrigin annotation is added to all controllers

## Performance Tips

1. Use indexes on frequently queried columns
2. Implement pagination for large result sets
3. Cache frequently accessed data
4. Use lazy loading for relationships
5. Add query optimization with @Query annotations

---

**Car Rental System Backend** - Production-ready REST API
