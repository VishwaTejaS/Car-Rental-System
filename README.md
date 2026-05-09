# Car Rental System - Professional Full Stack Application

A complete, professional Car Rental System built with Spring Boot, MySQL, HTML/CSS/JavaScript. This is an end-to-end solution for managing car rentals with both customer and admin interfaces.

## 🎯 Project Overview

**Full Stack Car Rental System** featuring:
- ✅ Customer Portal: Browse cars, check availability, book, and manage bookings
- ✅ Admin Dashboard: Manage cars inventory, view all bookings
- ✅ Spring Boot REST API with Layered Architecture
- ✅ MySQL Database with Proper Schema
- ✅ Professional UI with Responsive Design
- ✅ Authentication System (Customer & Admin)
- ✅ Real-time Availability Checking
- ✅ Automated Price Calculation

## 🏗️ Project Structure

```
full_stack_project/
├── frontend/                 # Customer & Admin UI
│   ├── index.html           # Customer Portal
│   ├── admin.html           # Admin Dashboard
│   ├── style.css            # Professional CSS Styling
│   ├── script.js            # Customer Portal JS
│   └── admin.js             # Admin Dashboard JS
│
├── backend/                 # Spring Boot Application
│   ├── pom.xml             # Maven Configuration
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/carrental/
│   │   │   │   ├── CarRentalApplication.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── CarController.java
│   │   │   │   │   ├── BookingController.java
│   │   │   │   │   └── AvailabilityController.java
│   │   │   │   ├── service/
│   │   │   │   │   ├── AuthService.java
│   │   │   │   │   ├── CarService.java
│   │   │   │   │   ├── BookingService.java
│   │   │   │   │   └── AvailabilityService.java
│   │   │   │   ├── repository/
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── CarRepository.java
│   │   │   │   │   └── BookingRepository.java
│   │   │   │   ├── model/
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── Car.java
│   │   │   │   │   └── Booking.java
│   │   │   │   └── dto/
│   │   │   │       ├── UserDTO.java
│   │   │   │       ├── CarDTO.java
│   │   │   │       └── BookingDTO.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── target/               # Compiled classes
│
└── database/                # Database Scripts
    └── schema.sql           # Create database & sample data
```

## 🔧 Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Professional responsive design
- **JavaScript (Fetch API)** - Dynamic interactions
- **LocalStorage** - Client-side user session management

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.1.5** - Web framework
- **Spring Data JPA** - Database ORM
- **MySQL 8.0** - Database

### Database
- **MySQL** - Relational database
- **Automated Schema** - DDL with foreign keys and indexes

## 🚀 Quick Start Guide

### Prerequisites
- Java JDK 17 or higher
- Maven 3.6+
- MySQL Server running locally
- Modern web browser
- VS Code or any text editor

### Step 1: Database Setup

1. Open MySQL Command Line or MySQL Workbench
2. Run all queries from `database/schema.sql`:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. When prompted for password, enter: `HeMa@1516`
4. This creates:
   - Database: `Car_Rental_System`
   - Tables: `users`, `cars`, `bookings`
   - Sample data for testing

**Verify Database:**
```sql
USE Car_Rental_System;
SELECT * FROM users;
SELECT * FROM cars;
SELECT * FROM bookings;
```

### Step 2: Start the Backend

```bash
# Navigate to backend folder
cd backend

# Build the project (first time)
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run

# The server will start at http://localhost:8080
```

**Backend Health Check:**
- Open: `http://localhost:8080/api/cars/all`
- Should return JSON array of cars

### Step 3: Run the Frontend

#### Option A: Direct Browser (Easiest)
1. Navigate to the `frontend` folder
2. Right-click on `index.html`
3. Select "Open with" → Choose your browser
4. Frontend will load and connect to the backend API

#### Option B: Local Server (Better)
```bash
# Using Python (if installed)
# Python 3.x
python -m http.server 3000 --directory frontend

# Python 2.x
python -m SimpleHTTPServer 3000

# Then open: http://localhost:3000
```

#### Option C: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. Browser opens automatically on port 5500

## 📝 Demo Credentials

### Customer Account
- **Email:** test@customer.com
- **Password:** password123

### Admin Account
- **Email:** admin@carrental.com
- **Password:** admin123

### Alternative Customer Accounts
- jane@customer.com / password456
- bob@customer.com / password789
- alice@customer.com / passabc123

## 🎨 Features

### Customer Portal (`index.html`)
1. **Authentication**
   - Login existing customer
   - Register new account
   - Session management via localStorage

2. **Browse & Book**
   - View all available cars
   - Filter by date range
   - Real-time availability checking
   - Automatic price calculation
   - One-click booking confirmation

3. **Booking Management**
   - View booking history
   - See booking details
   - Cancel active bookings
   - Track booking status

4. **User Interface**
   - Navigation bar with quick links
   - Sidebar with user info and actions
   - Professional card-based layout
   - Responsive mobile design
   - Toast notifications for feedback

### Admin Dashboard (`admin.html`)
1. **Car Management**
   - View all cars with details
   - Add new cars
   - Edit car information
   - Delete cars
   - Search by name/model/plate

2. **Booking Management**
   - View all customer bookings
   - Filter by status (Active/Completed/Cancelled)
   - Customer details display
   - Booking analytics

3. **Statistics**
   - Total cars count
   - Total bookings count
   - Real-time updates

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register-customer     Register new customer
POST   /api/auth/login-customer        Login customer
POST   /api/auth/login-admin           Login admin
```

### Cars
```
GET    /api/cars/all                   Get all cars
GET    /api/cars/{id}                  Get car by ID
POST   /api/cars/add                   Add new car (Admin)
PUT    /api/cars/{id}                  Update car (Admin)
DELETE /api/cars/{id}                  Delete car (Admin)
```

### Bookings
```
GET    /api/bookings/all               Get all bookings (Admin)
GET    /api/bookings/customer/{id}     Get customer bookings
GET    /api/bookings/car/{id}          Get car bookings (Admin)
POST   /api/bookings/create            Create new booking
PUT    /api/bookings/cancel/{id}       Cancel booking
PUT    /api/bookings/complete/{id}     Mark as completed (Admin)
```

### Availability
```
GET    /api/availability/check?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
       Check available cars for date range
```

## 📊 Database Schema

### Users Table
- `id` (Primary Key)
- `name` (String)
- `email` (Unique)
- `password` (String)
- `phone` (String)
- `role` (CUSTOMER / ADMIN)
- `created_at`, `updated_at` (Timestamps)

### Cars Table
- `id` (Primary Key)
- `name`, `model`, `type` (String)
- `price_per_day` (Double)
- `license_plate` (Unique)
- `year` (Integer)
- `available` (Boolean)
- `created_at`, `updated_at` (Timestamps)

### Bookings Table
- `id` (Primary Key)
- `car_id` (Foreign Key → cars)
- `customer_id` (Foreign Key → users)
- `start_date`, `end_date` (Date)
- `total_price` (Double)
- `status` (ACTIVE / COMPLETED / CANCELLED)
- `created_at`, `updated_at` (Timestamps)

## 🛡️ Architecture

### Layered Architecture (Backend)
```
Controller Layer
    ├─ Handles HTTP requests/responses
    ├─ Input validation
    └─ Error handling

Service Layer
    ├─ Business logic
    ├─ Calculations (price, availability)
    └─ Data transformation

Repository Layer
    ├─ Database operations
    ├─ JPA queries
    └─ Data access

Model Layer
    ├─ JPA Entities
    ├─ Database tables
    └─ Relationships
```

### Frontend Architecture
```
HTML (Structure)
    └─ Semantic markup
    └─ Forms & sections

CSS (Styling)
    └─ Professional design
    └─ Responsive breakpoints
    └─ CSS variables

JavaScript (Functionality)
    ├─ Auth functions
    ├─ API communication
    ├─ DOM manipulation
    ├─ State management
    └─ Utility functions
```

## 🔍 Key Features Explained

### Availability Checking
- Queries bookings for overlapping dates
- Prevents double-booking
- Shows only available cars
- Real-time status updates

### Booking Validation
- Date validation (end > start)
- Customer existence check
- Car availability verification
- Automatic price calculation

### Session Management
- LocalStorage for frontend
- User info persisted in browser
- Logout clears session
- No page reload needed

## 🚀 Deployment Guide

### Deploy Backend to Cloud

#### Using Heroku (Free/Hobby tier)
```bash
# 1. Install Heroku CLI
# 2. Create Procfile in backend folder:
web: java -Dserver.port=$PORT $JAVA_OPTS -jar target/*.jar

# 3. Deploy
heroku login
heroku create your-app-name
git push heroku main
```

#### Using AWS Elastic Beanstalk
```bash
# 1. Package the application
mvn clean package

# 2. Deploy using EB CLI
eb create car-rental-env
eb deploy
```

### Deploy Frontend to Netlify

#### Method 1: Direct Upload
1. Go to netlify.com
2. Create account
3. Drag & drop `frontend` folder
4. Netlify generates URL

#### Method 2: Git Integration
1. Push `frontend` folder to GitHub
2. Connect GitHub to Netlify
3. Auto-deploys on push

#### Method 3: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir=frontend
```

**Update API URL for Production:**

Edit `frontend/script.js` and `frontend/admin.js`:
```javascript
const API_BASE_URL = 'your-backend-url.com/api';
```

## 🧪 Testing

### Manual Testing Checklist

**Customer Features:**
- [ ] Register new account
- [ ] Login with credentials
- [ ] View all cars
- [ ] Filter by dates
- [ ] Book a car
- [ ] View booking history
- [ ] Cancel booking
- [ ] Logout

**Admin Features:**
- [ ] Login to admin dashboard
- [ ] Add new car
- [ ] Edit car details
- [ ] Delete car
- [ ] View all bookings
- [ ] Search cars
- [ ] Filter bookings by status

**API Testing:**
Use Postman or cURL:
```bash
# Get all cars
curl http://localhost:8080/api/cars/all

# Login
curl -X POST http://localhost:8080/api/auth/login-customer \
  -H "Content-Type: application/json" \
  -d '{"email":"test@customer.com","password":"password123"}'
```

## 🐛 Troubleshooting

### Issue: "Cannot connect to database"
**Solution:** 
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `application.properties`
- Run schema.sql again

### Issue: "Frontend can't reach backend"
**Solution:**
- Ensure backend is running on port 8080
- Check API_BASE_URL in JS files
- Check browser console for CORS errors

### Issue: "Port 8080 already in use"
**Solution:**
```bash
# Find process using port
lsof -i :8080

# Kill it (replace PID)
kill -9 <PID>

# Or change port in application.properties
server.port=8081
```

### Issue: "Maven build fails"
**Solution:**
```bash
# Clear cache
mvn clean

# Update dependencies
mvn dependency:resolve

# Full rebuild
mvn clean install -U
```

## 📋 Checklist for Deployment

- [ ] Database created with all tables
- [ ] Sample data inserted
- [ ] Backend compiles without errors
- [ ] All APIs tested and working
- [ ] Frontend can reach backend API
- [ ] Customer login/logout works
- [ ] Admin login works
- [ ] Car booking flow complete
- [ ] No hardcoded localhost URLs
- [ ] CORS enabled for production domain

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [JPA/Hibernate Guide](https://docs.jboss.org/hibernate/orm/6.0/userguide/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [REST API Best Practices](https://restfulapi.net/)

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Support

For issues or questions:
1. Check the troubleshooting section
2. Review error messages in console
3. Check browser console (F12)
4. Review backend logs

---

**Happy Coding! 🎉**
