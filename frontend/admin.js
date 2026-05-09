// ============================================
// Car Rental System - Admin Dashboard
// ============================================

// API Base URL - Change this when deploying
const API_BASE_URL = 'http://localhost:8080/api';

// Current admin user
let currentUser = null;
let cars = [];
let bookings = [];
let editingCarId = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadInitialPage();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const loginForm = document.getElementById('adminLoginForm');
    const carForm = document.getElementById('carForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleAdminLogin);
    }
    
    if (carForm) {
        carForm.addEventListener('submit', handleCarFormSubmit);
    }
}

// Load initial page - check if admin is logged in
function loadInitialPage() {
    const userData = localStorage.getItem('currentAdminUser');
    
    if (userData) {
        currentUser = JSON.parse(userData);
        document.getElementById('login').classList.remove('active');
        document.getElementById('cars').classList.add('active');
        updateUserDisplay();
        loadCars();
        loadStats();
    }
}

// ============================================
// Authentication Functions
// ============================================

function handleAdminLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    
    const loginData = { email, password };
    
    fetch(`${API_BASE_URL}/auth/login-admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Admin login failed. Please check your credentials.');
        }
        return response.json();
    })
    .then(data => {
        currentUser = data;
        localStorage.setItem('currentAdminUser', JSON.stringify(data));
        
        document.getElementById('adminLoginForm').reset();
        
        document.getElementById('login').classList.remove('active');
        document.getElementById('cars').classList.add('active');
        
        updateUserDisplay();
        loadCars();
        loadStats();
        
        showNotification('Admin login successful!', 'success');
    })
    .catch(error => {
        console.error('Admin login error:', error);
        showNotification('Admin login failed: ' + error.message, 'error');
    });
}

function logout() {
    localStorage.removeItem('currentAdminUser');
    currentUser = null;
    
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    document.getElementById('login').classList.add('active');
    
    document.getElementById('adminLoginForm').reset();
    
    showNotification('Logged out successfully!', 'success');
}

function updateUserDisplay() {
    if (currentUser) {
        document.getElementById('userData').innerHTML = `<strong>${currentUser.name}</strong><br>${currentUser.email}`;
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
    
    if (sectionId === 'cars') {
        loadCars();
    } else if (sectionId === 'bookings') {
        loadBookings();
    }
}

// ============================================
// Car Management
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
        carsList.innerHTML = '<p>No cars in the system. Click "Add New Car" to add one.</p>';
        return;
    }
    
    carsList.innerHTML = carList.map(car => `
        <div class="admin-car-card">
            <div class="admin-car-info">
                <h3>${car.name} - ${car.model}</h3>
                <div class="admin-car-details">
                    <div class="admin-car-detail">
                        <span class="admin-car-detail-label">Type</span>
                        <span class="admin-car-detail-value">${capitalizeFirst(car.type)}</span>
                    </div>
                    <div class="admin-car-detail">
                        <span class="admin-car-detail-label">License Plate</span>
                        <span class="admin-car-detail-value">${car.licensePlate}</span>
                    </div>
                    <div class="admin-car-detail">
                        <span class="admin-car-detail-label">Year</span>
                        <span class="admin-car-detail-value">${car.year}</span>
                    </div>
                    <div class="admin-car-detail">
                        <span class="admin-car-detail-label">Price/Day</span>
                        <span class="admin-car-detail-value">$${car.pricePerDay.toFixed(2)}</span>
                    </div>
                </div>
            </div>
            <div class="admin-car-actions">
                <button class="btn-primary" onclick="editCar(${car.id}, '${car.name}', '${car.model}', '${car.type}', ${car.pricePerDay}, '${car.licensePlate}', ${car.year})">
                    Edit
                </button>
                <button class="btn-danger" onclick="deleteCar(${car.id})">
                    Delete
                </button>
            </div>
        </div>
    `).join('');
    
    updateStats();
}

function showAddCarModal() {
    if (!currentUser) {
        showNotification('Please log in first!', 'error');
        return;
    }
    
    editingCarId = null;
    document.getElementById('carModalTitle').textContent = 'Add New Car';
    document.getElementById('carForm').reset();
    document.getElementById('carModal').classList.add('active');
}

function editCar(id, name, model, type, price, licensePlate, year) {
    editingCarId = id;
    document.getElementById('carModalTitle').textContent = 'Edit Car';
    
    document.getElementById('carName').value = name;
    document.getElementById('carModel').value = model;
    document.getElementById('carType').value = type;
    document.getElementById('carPrice').value = price;
    document.getElementById('carLicensePlate').value = licensePlate;
    document.getElementById('carYear').value = year;
    
    document.getElementById('carModal').classList.add('active');
}

function closeCarModal() {
    document.getElementById('carModal').classList.remove('active');
    editingCarId = null;
}

function handleCarFormSubmit(e) {
    e.preventDefault();
    
    const carData = {
        name: document.getElementById('carName').value,
        model: document.getElementById('carModel').value,
        type: document.getElementById('carType').value,
        pricePerDay: parseFloat(document.getElementById('carPrice').value),
        licensePlate: document.getElementById('carLicensePlate').value,
        year: parseInt(document.getElementById('carYear').value)
    };
    
    const method = editingCarId ? 'PUT' : 'POST';
    const url = editingCarId ? `${API_BASE_URL}/cars/${editingCarId}` : `${API_BASE_URL}/cars/add`;
    
    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(carData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Failed to ${editingCarId ? 'update' : 'add'} car.`);
        }
        return response.json();
    })
    .then(data => {
        closeCarModal();
        loadCars();
        showNotification(`Car ${editingCarId ? 'updated' : 'added'} successfully!`, 'success');
    })
    .catch(error => {
        console.error('Car form error:', error);
        showNotification('Error: ' + error.message, 'error');
    });
}

function deleteCar(carId) {
    if (!confirm('Are you sure you want to delete this car? This action cannot be undone.')) {
        return;
    }
    
    fetch(`${API_BASE_URL}/cars/${carId}`, {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to delete car.');
        }
        return response.text();
    })
    .then(() => {
        loadCars();
        showNotification('Car deleted successfully!', 'success');
    })
    .catch(error => {
        console.error('Delete error:', error);
        showNotification('Error: ' + error.message, 'error');
    });
}

function searchCars() {
    const searchTerm = document.getElementById('carSearch').value.toLowerCase();
    
    if (!searchTerm) {
        displayCars(cars);
        return;
    }
    
    const filteredCars = cars.filter(car =>
        car.name.toLowerCase().includes(searchTerm) ||
        car.model.toLowerCase().includes(searchTerm) ||
        car.licensePlate.toLowerCase().includes(searchTerm)
    );
    
    displayCars(filteredCars);
}

// ============================================
// Bookings Management
// ============================================

function loadBookings() {
    fetch(`${API_BASE_URL}/bookings/all`)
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
        bookingsList.innerHTML = '<p>No bookings in the system yet.</p>';
        return;
    }
    
    bookingsList.innerHTML = bookingList.map(booking => `
        <div class="booking-card">
            <div class="booking-header">
                <div>
                    <span class="booking-car-name">${booking.carName} ${booking.carModel}</span>
                    <p style="color: var(--text-light); font-size: 0.9rem; margin-top: 0.25rem;">Customer: <strong>${booking.customerName}</strong></p>
                </div>
                <span class="booking-status ${booking.status.toLowerCase()}">${capitalizeFirst(booking.status)}</span>
            </div>
            <div class="booking-details">
                <div class="booking-detail">
                    <span class="booking-detail-label">Customer Email</span>
                    <span class="booking-detail-value">${booking.customerEmail}</span>
                </div>
                <div class="booking-detail">
                    <span class="booking-detail-label">Start Date</span>
                    <span class="booking-detail-value">${formatDate(booking.startDate)}</span>
                </div>
                <div class="booking-detail">
                    <span class="booking-detail-label">End Date</span>
                    <span class="booking-detail-value">${formatDate(booking.endDate)}</span>
                </div>
                <div class="booking-detail">
                    <span class="booking-detail-label">Total Price</span>
                    <span class="booking-detail-value">$${booking.totalPrice.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function filterBookings() {
    const status = document.getElementById('bookingStatus').value;
    
    if (!status) {
        displayBookings(bookings);
        return;
    }
    
    const filteredBookings = bookings.filter(booking =>
        booking.status.toLowerCase() === status.toUpperCase()
    );
    
    displayBookings(filteredBookings);
}

// ============================================
// Statistics
// ============================================

function loadStats() {
    Promise.all([
        fetch(`${API_BASE_URL}/cars/all`).then(r => r.json()),
        fetch(`${API_BASE_URL}/bookings/all`).then(r => r.json())
    ])
    .then(([carsData, bookingsData]) => {
        document.getElementById('totalCars').textContent = carsData.length;
        document.getElementById('totalBookings').textContent = bookingsData.length;
    })
    .catch(error => console.error('Error loading stats:', error));
}

function updateStats() {
    document.getElementById('totalCars').textContent = cars.length;
}

// ============================================
// Utility Functions
// ============================================

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function showNotification(message, type = 'info') {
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
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add animations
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
