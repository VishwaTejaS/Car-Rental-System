# QUICK REFERENCE - Car Rental System

## 🚀 START PROJECT (in order)

### 1. Database
```bash
# Open MySQL and run: database/schema.sql
mysql -u root -p < database/schema.sql
# Password: HeMa@1516
```

### 2. Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
# Server starts at: http://localhost:8080
```

### 3. Frontend
```bash
# Option A: Direct (double-click frontend/index.html)
# Option B: Python server
cd frontend
python -m http.server 8000
# Open: http://localhost:8000
```

---

## 🔐 DEMO CREDENTIALS

### Customer
- Email: test@customer.com
- Password: password123

### Admin
- Email: admin@carrental.com
- Password: admin123

### DB Connection
```
URL: jdbc:mysql://localhost:3306/Car_Rental_System
User: root
Password: HeMa@1516
```

---

## 🌐 IMPORTANT URLS

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend (Customer) | http://localhost:5500/frontend/index.html | Customer portal |
| Frontend (Admin) | http://localhost:5500/frontend/admin.html | Admin dashboard |
| Backend | http://localhost:8080 | REST API server |
| API Cars | http://localhost:8080/api/cars/all | Get all cars |
| API Bookings | http://localhost:8080/api/bookings/all | Get all bookings |
| API Availability | http://localhost:8080/api/availability/check | Check availability |

---

## 📂 PROJECT STRUCTURE

```
full_stack_project/
├── frontend/           ← HTML/CSS/JS (Open index.html or admin.html)
├── backend/            ← Spring Boot (Run with: mvn spring-boot:run)
├── database/           ← SQL scripts (Run with: mysql -u root -p)
├── README.md           ← Full documentation
├── SETUP_GUIDE.md      ← Detailed setup steps
└── QUICK_REFERENCE.md  ← This file
```

---

## 🔑 KEY API ENDPOINTS

### Auth
```
POST /api/auth/register-customer   Register customer
POST /api/auth/login-customer      Login customer
POST /api/auth/login-admin         Login admin
```

### Cars
```
GET  /api/cars/all        Get all cars
POST /api/cars/add        Add car
PUT  /api/cars/{id}       Update car
DEL  /api/cars/{id}       Delete car
```

### Bookings
```
POST   /api/bookings/create              Create booking
GET    /api/bookings/customer/{id}       Get customer bookings
GET    /api/bookings/all                 Get all bookings
PUT    /api/bookings/cancel/{id}         Cancel booking
```

### Availability
```
GET /api/availability/check?startDate=2024-01-20&endDate=2024-01-25
```

---

## 🧪 QUICK TEST

```bash
# Test Frontend is loaded
curl http://localhost:5500/frontend/

# Test Backend is running
curl http://localhost:8080/api/cars/all

# Test Login
curl -X POST http://localhost:8080/api/auth/login-customer \
  -H "Content-Type: application/json" \
  -d '{"email":"test@customer.com","password":"password123"}'
```

---

## ⚙️ FILES TO KNOW

| File | Purpose |
|------|---------|
| `application.properties` | Database config |
| `pom.xml` | Dependencies & build |
| `schema.sql` | Create database |
| `index.html` | Customer portal |
| `admin.html` | Admin dashboard |
| `script.js` | Customer logic |
| `admin.js` | Admin logic |
| `style.css` | All styling |

---

## 🔧 TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Port 8080 in use | `lsof -i :8080` then `kill -9 <PID>` |
| Database error | Check MySQL running, verify password |
| Can't reach backend | Check localhost:8080 in browser first |
| Build fails | Run `mvn clean install -U` |
| Frontend blank | Check browser console (F12) for errors |

---

## 📊 DATABASE STATS

After setup, you'll have:
- **5 Admin/Customer users** (includes demo accounts)
- **10 Sample cars** (Sedan, SUV, etc.)
- **6 Sample bookings** (past and upcoming)

---

## 🚀 DEPLOY TO PRODUCTION

### Frontend → Netlify
1. Go to netlify.com
2. Drag & drop `frontend` folder
3. Update API_BASE_URL in script.js

### Backend → Heroku
1. Create Heroku account
2. Run: `heroku create your-app-name`
3. Deploy: `git push heroku main`

---

## 📞 SUPPORT

1. **Check README.md** for full documentation
2. **Check SETUP_GUIDE.md** for detailed steps
3. **Check browser console (F12)** for errors
4. **Check backend logs** for API errors

---

**Last Updated:** January 2024
**Version:** 1.0.0
