# SETUP AND DEPLOYMENT GUIDE
# Car Rental System - Complete Step-by-Step Instructions

## ✅ PREREQUISITES

Before starting, ensure you have:
- [ ] Java JDK 17 or higher installed
- [ ] Maven 3.6+ installed
- [ ] MySQL Server installed and running
- [ ] Git installed (optional, for version control)
- [ ] VS Code or any text editor
- [ ] Modern web browser (Chrome, Firefox, Edge, Safari)

## 📥 INSTALLATION VERIFICATION

### Check Java Installation
```bash
java -version
# Should show Java 17 or higher
```

### Check Maven Installation
```bash
mvn -version
# Should show Maven 3.6+
```

### Check MySQL Installation
```bash
mysql --version
# Should show MySQL version
```

## 🗄️ DATABASE SETUP (Most Important - Do First!)

### Step 1: Open MySQL Command Line

**On Windows:**
```bash
# Open Command Prompt and run:
mysql -u root -p

# Enter password when prompted: HeMa@1516
```

**On Mac/Linux:**
```bash
mysql -u root -p
# Enter password: HeMa@1516
```

### Step 2: Execute SQL Script

Once you're in MySQL:

```sql
-- Copy and paste the entire content from: database/schema.sql

-- If using command line, you can also do:
-- From your project root folder in terminal:
mysql -u root -p < database/schema.sql
-- Enter password: HeMa@1516
```

### Step 3: Verify Database was Created

Run these commands in MySQL:

```sql
-- Check database exists
SHOW DATABASES;
-- You should see: Car_Rental_System

-- Use the database
USE Car_Rental_System;

-- Check tables exist
SHOW TABLES;
-- You should see: bookings, cars, users

-- Check data is loaded
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_cars FROM cars;
SELECT COUNT(*) as total_bookings FROM bookings;

-- Check demo users
SELECT email, role FROM users;
-- Should show:
-- admin@carrental.com | ADMIN
-- test@customer.com | CUSTOMER
-- jane@customer.com | CUSTOMER
-- bob@customer.com | CUSTOMER
-- alice@customer.com | CUSTOMER
```

✅ **Database setup is complete when:**
- Database `Car_Rental_System` exists
- All 3 tables exist
- Demo data is visible

## 🔧 BACKEND SETUP (Spring Boot)

### Step 1: Verify Database Configuration

Open: `backend/src/main/resources/application.properties`

Verify these settings match your MySQL setup:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/Car_Rental_System
spring.datasource.username=root
spring.datasource.password=HeMa@1516
```

### Step 2: Build the Project

Open Terminal/Command Prompt in the `backend` folder:

```bash
# Option 1: First time setup (downloads dependencies - takes longer)
mvn clean install

# Option 2: Quick rebuild
mvn clean package

# Option 3: Just build without tests
mvn clean package -DskipTests
```

**Expected Output:**
```
[INFO] BUILD SUCCESS
[INFO] Total time: XX.XXX s
```

### Step 3: Start the Backend Server

Still in `backend` folder:

```bash
# Option 1: Run directly
mvn spring-boot:run

# Option 2: Run the JAR file after building
java -jar target/car-rental-system-1.0.0.jar
```

**Expected Output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_|\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::       (v3.1.5)

2024-01-15 10:30:45.123 INFO ... CarRentalApplication : Started CarRentalApplication
2024-01-15 10:30:45.500 INFO ... DispatcherServlet : Initializing Servlet 'dispatcherServlet'
```

### Step 4: Verify Backend is Running

In a new terminal/browser:

```bash
# Check if server is responding
curl http://localhost:8080/api/cars/all

# Should return JSON array of cars
```

Or open in browser:
```
http://localhost:8080/api/cars/all
```

You should see a JSON array with all cars from the database.

✅ **Backend is ready when:**
- Server starts without errors
- Console shows "Started CarRentalApplication"
- API endpoints return JSON data
- No "connection refused" errors

## 🎨 FRONTEND SETUP (HTML/CSS/JavaScript)

### Option A: Open HTML File Directly (Easiest)

1. Navigate to `frontend` folder
2. Right-click on `index.html`
3. Select "Open with" → Choose your browser
4. Works immediately!

### Option B: Use Python Local Server (Better for CORS)

```bash
# Navigate to frontend folder
cd frontend

# Python 3.x
python -m http.server 8000

# Python 2.x (older)
python -m SimpleHTTPServer 8000

# Open browser: http://localhost:8000
```

### Option C: VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Open `index.html`
3. Right-click → "Open with Live Server"
4. Browser opens automatically

### Option D: Node.js HTTP Server

```bash
# If you have Node.js installed
npx http-server frontend -p 8000

# Open: http://localhost:8000
```

## 🧪 COMPLETE WORKFLOW - TESTING

### Test 1: Customer Registration & Login

1. Open: `http://localhost:5500` (or your frontend URL)
2. Go to "Register" tab
3. Fill form:
   - Name: Test User
   - Email: newuser@test.com
   - Password: testpass123
   - Phone: 555-1234
4. Click "Register"
5. Should see success notification
6. Should be logged in automatically

### Test 2: Browse & Filter Cars

1. Click "Browse Cars" or refresh
2. You should see car cards with:
   - Car name and model
   - Type (Sedan, SUV, etc.)
   - Year
   - Price per day
   - "Available" badge
   - "Book Now" button

3. Test filtering:
   - Select start date (e.g., 5 days from now)
   - Select end date (e.g., 8 days from now)
   - Click "Check Availability"
   - Should show only cars available for those dates

### Test 3: Book a Car

1. Select dates
2. Click "Book Now" on any car
3. Modal opens showing:
   - Car details
   - Start and end dates
   - Number of days
   - Price per day
   - Total price
4. Click "Confirm Booking"
5. Should see success message
6. Booking appears in "My Bookings"

### Test 4: View Bookings

1. Click "My Bookings"
2. You should see all your bookings with:
   - Car name
   - Start/End dates
   - Duration
   - Total price
   - Status badge
   - Cancel button (if active)

### Test 5: Cancel Booking

1. In "My Bookings"
2. Find an ACTIVE booking
3. Click "Cancel Booking"
4. Confirm in popup
5. Status changes to "CANCELLED"

### Test 6: Admin Dashboard

1. Open: `frontend/admin.html`
2. Login with: admin@carrental.com / admin123
3. You should see:
   - Manage Cars section
   - All Bookings view
   - Statistics sidebar

### Test 7: Admin Add Car

1. Click "+ Add New Car" button
2. Fill form:
   - Name: Test Car
   - Model: TestModel
   - Type: sedan
   - Price: 99.99
   - License Plate: TEST999
   - Year: 2024
3. Click "Save Car"
4. Car appears in list

### Test 8: Admin Edit Car

1. In Manage Cars
2. Click "Edit" on any car
3. Modify values
4. Click "Save Car"
5. Changes appear immediately

### Test 9: Admin Delete Car

1. Click "Delete" on any car
2. Confirm deletion
3. Car is removed from list

### Test 10: API Testing with Curl

```bash
# Get all cars
curl http://localhost:8080/api/cars/all

# Login customer
curl -X POST http://localhost:8080/api/auth/login-customer \
  -H "Content-Type: application/json" \
  -d '{"email":"test@customer.com","password":"password123"}'

# Login admin
curl -X POST http://localhost:8080/api/auth/login-admin \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@carrental.com","password":"admin123"}'

# Check availability
curl "http://localhost:8080/api/availability/check?startDate=2024-01-20&endDate=2024-01-25"

# Get all bookings (admin)
curl http://localhost:8080/api/bookings/all
```

## 🚀 DEPLOYING TO PRODUCTION

### Option 1: Deploy Backend to Heroku

```bash
# 1. Create Heroku account at heroku.com

# 2. Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# 3. In backend folder, create Procfile:
echo "web: java -Dserver.port=\$PORT \$JAVA_OPTS -jar target/*.jar" > Procfile

# 4. Login to Heroku
heroku login

# 5. Create app
heroku create your-app-name

# 6. Add MySQL database
heroku addons:create jawsdb:kitefin

# 7. Update app configuration
heroku config:set spring.datasource.url=<jawsdb-url>

# 8. Deploy
git push heroku main

# 9. View logs
heroku logs --tail
```

### Option 2: Deploy Backend to AWS

```bash
# Build the JAR file
mvn clean package

# Create EC2 instance with Java 17
# Upload JAR file via SCP
# Run: java -jar car-rental-system-1.0.0.jar
```

### Option 3: Deploy Backend with Docker

Create `backend/Dockerfile`:
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/car-rental-system-1.0.0.jar app.jar
CMD ["java", "-jar", "app.jar"]
```

Build and push:
```bash
docker build -t car-rental-backend:1.0 .
docker run -p 8080:8080 car-rental-backend:1.0
```

### Deploy Frontend to Netlify

1. Go to https://app.netlify.com
2. Create account if needed
3. Click "New site from Git" or "Drag and drop"
4. Upload `frontend` folder
5. Netlify provides your URL
6. Update API URL in JavaScript:

Edit `frontend/script.js`:
```javascript
const API_BASE_URL = 'https://your-backend-url.com/api';
```

Edit `frontend/admin.js`:
```javascript
const API_BASE_URL = 'https://your-backend-url.com/api';
```

## 🔒 SECURITY CHECKLIST

For production, also:

- [ ] Use HTTPS/SSL certificates
- [ ] Hash passwords with BCrypt
- [ ] Implement proper JWT authentication
- [ ] Add CORS restrictions
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Add rate limiting
- [ ] Enable HTTPS redirect
- [ ] Add API authentication tokens

## 📝 IMPORTANT NOTES

1. **Database Backup:** Regularly backup your MySQL database
2. **API Base URL:** Update API_BASE_URL in JS files before deployment
3. **Passwords:** Use hashed passwords in production
4. **CORS:** Currently allows all origins; restrict in production
5. **Error Handling:** Check browser console (F12) for errors

## 🆘 COMMON ISSUES & SOLUTIONS

### "Port 8080 is already in use"
```bash
# Find what's using port 8080
lsof -i :8080

# Kill it (replace XXXXX with PID)
kill -9 XXXXX

# Or use different port
# In application.properties: server.port=8081
```

### "Database connection refused"
- MySQL service not running
- Wrong password in application.properties
- Database doesn't exist

### "Frontend can't reach backend"
- Backend not running
- Wrong API_BASE_URL in JS
- CORS issue (check browser console)

### "Maven build fails"
```bash
# Clear Maven cache
mvn clean

# Update dependencies
mvn install -U

# Check Java version
java -version
```

## ✅ FINAL CHECKLIST

Before considering project complete:

- [ ] Database created and populated
- [ ] Backend builds and runs without errors
- [ ] All APIs respond correctly
- [ ] Frontend opens and displays correctly
- [ ] Customer can register and login
- [ ] Customer can browse cars
- [ ] Customer can filter by dates
- [ ] Customer can book cars
- [ ] Customer can view bookings
- [ ] Customer can cancel bookings
- [ ] Admin can login
- [ ] Admin can add cars
- [ ] Admin can edit cars
- [ ] Admin can delete cars
- [ ] Admin can view all bookings
- [ ] No hardcoded localhost paths remain
- [ ] No console errors (F12)

---

**You're all set! Happy coding! 🎉**
