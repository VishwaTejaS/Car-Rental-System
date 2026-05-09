// ============================================
// Car Rental System - Customer Portal
// ============================================

// API Base URL - Change this when deploying
const API_BASE_URL = 'http://localhost:8080/api';

// Current user data
let currentUser = null;
let selectedCar = null;
let selectedStartDate = null;
let selectedEndDate = null;
let cars = [];
let bookings = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadInitialPage();
    setupEventListeners();
    setMinimumDate();
});

// Setup event listeners for forms
function setupEventListeners() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

// Set minimum date for date inputs (today)
function setMinimumDate() {
    const today = new Date().toISOString().split('T')[0];
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    
    if (startDateInput) startDateInput.min = today;
    if (endDateInput) endDateInput.min = today;
}

// Load initial page - check if user is already logged in
function loadInitialPage() {
    const userData = localStorage.getItem('currentUser');
    
    if (userData) {
        currentUser = JSON.parse(userData);
        document.getElementById('login').classList.remove('active');
        document.getElementById('browse').classList.add('active');
        updateUserDisplay();
        loadCars();
        loadBookings();
    }
}

// ============================================
// Authentication Functions
// ============================================

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Call backend API
    const loginData = { email, password };
    
    fetch(`${API_BASE_URL}/auth/login-customer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Login failed. Please check your credentials.');
        }
        return response.json();
    })
    .then(data => {
        // Store user in localStorage
        currentUser = data;
        localStorage.setItem('currentUser', JSON.stringify(data));
        
        // Clear form
        document.getElementById('loginForm').reset();
        
        // Update UI
        document.getElementById('login').classList.remove('active');
        document.getElementById('browse').classList.add('active');
        
        updateUserDisplay();
        loadCars();
        loadBookings();
        
        showNotification('Login successful!', 'success');
    })
    .catch(error => {
        console.error('Login error:', error);
        showNotification('Login failed: ' + error.message, 'error');
    });
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const phone = document.getElementById('registerPhone').value;
    
    const registerData = { name, email, password, phone };
    
    fetch(`${API_BASE_URL}/auth/register-customer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Registration failed. Email might already exist.');
        }
        return response.json();
    })
    .then(data => {
        // Auto-login after registration
        currentUser = data;
        localStorage.setItem('currentUser', JSON.stringify(data));
        
        // Clear form and switch tab
        document.getElementById('registerForm').reset();
        
        // Update UI
        document.getElementById('login').classList.remove('active');
        document.getElementById('browse').classList.add('active');
        
        updateUserDisplay();
        loadCars();
        loadBookings();
        
        showNotification('Registration successful! Welcome!', 'success');
    })
    .catch(error => {
        console.error('Registration error:', error);
        showNotification('Registration failed: ' + error.message, 'error');
    });
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    
    // Reset UI
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    document.getElementById('login').classList.add('active');
    
    // Clear forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
    
    showNotification('Logged out successfully!', 'success');
}

function updateUserDisplay() {
    if (currentUser) {
        document.getElementById('userData').innerHTML = `<strong>${currentUser.name}</strong><br>${currentUser.email}`;
    }
}

// ============================================
// Tab Switching
// ============================================

function switchTab(tab) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    // Show selected form and tab
    if (tab === 'login') {
        document.getElementById('loginForm').classList.add('active');
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
    } else {
        document.getElementById('registerForm').classList.add('active');
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
    }
}

// ============================================
// Section Navigation
// ============================================

function showSection(sectionId) {
    if (!currentUser) {
        showNotification('Please log in first!', 'error');
        return;
    }
    
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    
    if (sectionId === 'browse') {
        loadCars();
    } else if (sectionId === 'bookings') {
        loadBookings();
    }
}

// ============================================
// Cars Management
// ============================================

function loadCars() {
    fetch(`${API_BASE_URL}/cars/all`)
        .then(response => response.json())
        .then(data => {
            cars = data;
            displayCars(cars);
        })
        .catch(error => {
            console.error('Error loading cars:', error);
            document.getElementById('carsList').innerHTML = '<p>Error loading cars. Please try again.</p>';
        });
}

function displayCars(carList) {
    const carsList = document.getElementById('carsList');
    
    if (carList.length === 0) {
        carsList.innerHTML = '<p>No cars available at the moment.</p>';
        return;
    }
    
    carsList.innerHTML = carList.map(car => `
        <div class="car-card">
            <div class="car-card-header">
                <h3>${car.name}</h3>
                <p>${car.model}</p>
            </div>
            <div class="car-card-body">
                <div class="car-info">
                    <span class="car-info-label">Type:</span>
                    <span class="car-info-value">${capitalizeFirst(car.type)}</span>
                </div>
                <div class="car-info">
                    <span class="car-info-label">Year:</span>
                    <span class="car-info-value">${car.year}</span>
                </div>
                <div class="car-info">
                    <span class="car-info-label">License Plate:</span>
                    <span class="car-info-value">${car.licensePlate}</span>
                </div>
                <div class="price-tag">$${car.pricePerDay.toFixed(2)}/day</div>
                <div class="availability-badge ${car.available ? 'available' : 'unavailable'}">
                    ${car.available ? '✓ Available' : '✗ Not Available'}
                </div>
                <div class="car-actions">
                    <button class="btn-primary" onclick="openBookingModal(${car.id}, '${car.name}', '${car.model}', ${car.pricePerDay})">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterCars() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!startDate || !endDate) {
        showNotification('Please select both start and end dates!', 'error');
        return;
    }
    
    if (new Date(startDate) >= new Date(endDate)) {
        showNotification('End date must be after start date!', 'error');
        return;
    }
    
    // API call to check availability
    fetch(`${API_BASE_URL}/availability/check?startDate=${startDate}&endDate=${endDate}`)
        .then(response => response.json())
        .then(availableCars => {
            displayCars(availableCars);
            showNotification(`Found ${availableCars.length} available cars!`, 'success');
        })
        .catch(error => {
            console.error('Error filtering cars:', error);
            showNotification('Error checking availability. Please try again.', 'error');
        });
}

// ============================================
// Booking Modal
// ============================================

function openBookingModal(carId, carName, carModel, pricePerDay) {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!startDate || !endDate) {
        showNotification('Please select dates first!', 'error');
        return;
    }
    
    selectedCar = {
        id: carId,
        name: carName,
        model: carModel,
        pricePerDay: pricePerDay
    };
    selectedStartDate = startDate;
    selectedEndDate = endDate;
    
    const days = getDaysBetween(new Date(startDate), new Date(endDate));
    const totalPrice = days * pricePerDay;
    
    const bookingDetails = document.getElementById('bookingDetails');
    bookingDetails.innerHTML = `
        <p><strong>Car:</strong> <span>${carName} ${carModel}</span></p>
        <p><strong>Start Date:</strong> <span>${formatDate(startDate)}</span></p>
        <p><strong>End Date:</strong> <span>${formatDate(endDate)}</span></p>
        <p><strong>Duration:</strong> <span>${days} days</span></p>
        <p><strong>Price per Day:</strong> <span>$${pricePerDay.toFixed(2)}</span></p>
        <hr style="margin: 0.75rem 0;">
        <p><strong>Total Price:</strong> <span style="font-size: 1.3rem; color: #16a34a;">$${totalPrice.toFixed(2)}</span></p>
    `;
    
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
}

function confirmBooking() {
    if (!selectedCar || !selectedStartDate || !selectedEndDate || !currentUser) {
        showNotification('Invalid booking data!', 'error');
        return;
    }
    
    const bookingData = {
        carId: selectedCar.id,
        customerId: currentUser.id,
        startDate: selectedStartDate,
        endDate: selectedEndDate
    };
    
    fetch(`${API_BASE_URL}/bookings/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Booking failed. Car may not be available.');
        }
        return response.json();
    })
    .then(data => {
        closeModal();
        
        // Reset booking form
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
        
        // Reload bookings and cars
        loadBookings();
        loadCars();
        
        showNotification('Booking confirmed successfully!', 'success');
        
        // Show booking details
        setTimeout(() => {
            showSection('bookings');
        }, 1000);
    })
    .catch(error => {
        console.error('Booking error:', error);
        showNotification('Booking failed: ' + error.message, 'error');
    });
}

function closeModal() {
    document.getElementById('bookingModal').classList.remove('active');
}

// ============================================
// Bookings Management
// ============================================

function loadBookings() {
    if (!currentUser) return;
    
    fetch(`${API_BASE_URL}/bookings/customer/${currentUser.id}`)
        .then(response => response.json())
        .then(data => {
            bookings = data;
            displayBookings(bookings);
        })
        .catch(error => {
            console.error('Error loading bookings:', error);
            document.getElementById('bookingsList').innerHTML = '<p>Error loading bookings. Please try again.</p>';
        });
}

function displayBookings(bookingList) {
    const bookingsList = document.getElementById('bookingsList');
    
    if (bookingList.length === 0) {
        bookingsList.innerHTML = '<p>You have no bookings yet. Start by browsing available cars!</p>';
        return;
    }
    
    bookingsList.innerHTML = bookingList.map(booking => `
        <div class="booking-card">
            <div class="booking-header">
                <span class="booking-car-name">${booking.carName} ${booking.carModel}</span>
                <span class="booking-status ${booking.status.toLowerCase()}">${capitalizeFirst(booking.status)}</span>
            </div>
            <div class="booking-details">
                <div class="booking-detail">
                    <span class="booking-detail-label">Start Date</span>
                    <span class="booking-detail-value">${formatDate(booking.startDate)}</span>
                </div>
                <div class="booking-detail">
                    <span class="booking-detail-label">End Date</span>
                    <span class="booking-detail-value">${formatDate(booking.endDate)}</span>
                </div>
                <div class="booking-detail">
                    <span class="booking-detail-label">Duration</span>
                    <span class="booking-detail-value">${getDaysBetween(new Date(booking.startDate), new Date(booking.endDate))} days</span>
                </div>
                <div class="booking-detail">
                    <span class="booking-detail-label">Total Price</span>
                    <span class="booking-detail-value">$${booking.totalPrice.toFixed(2)}</span>
                </div>
            </div>
            <div class="booking-actions">
                ${booking.status === 'ACTIVE' ? `<button class="btn-danger" onclick="cancelBooking(${booking.id})">Cancel Booking</button>` : '<span style="color: var(--text-light); font-size: 0.9rem;">This booking cannot be modified</span>'}
            </div>
        </div>
    `).join('');
}

function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) {
        return;
    }
    
    fetch(`${API_BASE_URL}/bookings/cancel/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Cancellation failed. Booking may have already started.');
        }
        return response.json();
    })
    .then(() => {
        loadBookings();
        showNotification('Booking cancelled successfully!', 'success');
    })
    .catch(error => {
        console.error('Cancellation error:', error);
        showNotification('Cancellation failed: ' + error.message, 'error');
    });
}

// ============================================
// Utility Functions
// ============================================

function getDaysBetween(date1, date2) {
    const timeDiff = Math.abs(date2 - date1);
    const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    return daysDiff;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#16a34a' : type === 'error' ? '#dc2626' : '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.innerHTML = message;
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add animations for notifications
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
