// Car Collection Data
const cars = [
    {
        id: 1,
        name: "Range Rover Vogue",
        category: "suv",
        price: "2.39 Cr",
        image: "assets/suv.jpg",
        specs: { engine: "3.0L Diesel", mileage: "13.1 kmpl", transmission: "Automatic" }
    },
    {
        id: 2,
        name: "Mercedes S-Class",
        category: "sedan",
        price: "1.60 Cr",
        image: "assets/sedan.jpg",
        specs: { engine: "2.9L Diesel", mileage: "12.8 kmpl", transmission: "Automatic" }
    },
    {
        id: 3,
        name: "Tesla Model S",
        category: "electric",
        price: "1.50 Cr",
        image: "assets/electric.jpg",
        specs: { range: "650 km", speed: "250 km/h", transmission: "Single Speed" }
    },
    {
        id: 4,
        name: "BMW X7",
        category: "suv",
        price: "1.24 Cr",
        image: "assets/suv.jpg",
        specs: { engine: "3.0L Petrol", mileage: "11.2 kmpl", transmission: "Automatic" }
    },
    {
        id: 5,
        name: "Audi e-tron GT",
        category: "electric",
        price: "1.80 Cr",
        image: "assets/electric.jpg",
        specs: { range: "480 km", speed: "245 km/h", transmission: "Automatic" }
    },
    {
        id: 6,
        name: "Jaguar XF",
        category: "sedan",
        price: "71.60 Lakh",
        image: "assets/premium_sedan.jpg",
        specs: { engine: "2.0L Petrol", mileage: "14.4 kmpl", transmission: "Automatic" }
    }
];

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Sticky Navbar
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('sticky');
    } else {
        nav.classList.remove('sticky');
    }

    // Back to top visibility
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 500) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }
});

// Car Grid Rendering
function renderCars(filter = 'all') {
    const carGrid = document.getElementById('carGrid');
    carGrid.innerHTML = '';

    const filteredCars = filter === 'all' ? cars : cars.filter(car => car.category === filter);

    filteredCars.forEach(car => {
        const carCard = `
            <div class="car-card reveal active">
                <div class="car-img">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="car-info">
                    <span class="car-category">${car.category}</span>
                    <h3 class="car-name">${car.name}</h3>
                    <p class="car-price">₹ ${car.price}</p>
                    <div class="car-actions">
                        <button class="btn btn-gold" onclick="openModal()">Book Now</button>
                        <button class="btn btn-outline" onclick="openDetailsModal(${car.id})">Details</button>
                    </div>
                </div>
            </div>
        `;
        carGrid.innerHTML += carCard;
    });
}

// Filter Logic
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCars(btn.dataset.filter);
    });
});

// EMI Calculator
function calculateEMI() {
    const p = parseFloat(document.getElementById('carPrice').value);
    const d = parseFloat(document.getElementById('downPayment').value);
    const r = parseFloat(document.getElementById('interestRate').value) / 12 / 100;
    const n = parseFloat(document.getElementById('tenure').value) * 12;

    const principal = p - d;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    
    const formattedEMI = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(emi);

    document.getElementById('emiValue').innerText = formattedEMI;
}

// Modal Functions
function openModal() {
    document.getElementById('bookingModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openDetailsModal(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    const detailsContent = document.getElementById('detailsContent');
    
    let specsHtml = '';
    for (const [key, value] of Object.entries(car.specs)) {
        specsHtml += `<div style="margin-bottom: 10px;"><strong>${key.charAt(0).toUpperCase() + key.slice(1)}:</strong> ${value}</div>`;
    }

    detailsContent.innerHTML = `
        <div class="details-img">
            <img src="${car.image}" alt="${car.name}" style="width: 100%; border-radius: 8px;">
        </div>
        <div class="details-info">
            <span class="car-category" style="color: var(--primary-gold);">${car.category}</span>
            <h2 style="margin: 10px 0;">${car.name}</h2>
            <p class="car-price" style="font-size: 1.5rem; color: var(--primary-gold); margin-bottom: 20px;">₹ ${car.price}</p>
            <div class="specs-grid" style="margin-bottom: 30px; background: var(--glass-bg); padding: 15px; border-radius: 8px;">
                ${specsHtml}
            </div>
            <div style="display: flex; gap: 15px;">
                <button class="btn btn-gold" style="flex: 1;" onclick="closeDetailsModal(); openModal();">Book Test Drive</button>
                <button class="btn btn-outline" style="flex: 1;" onclick="calculateEMIForCar('${car.price}')">View EMI</button>
            </div>
        </div>
    `;

    document.getElementById('detailsModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeDetailsModal() {
    document.getElementById('detailsModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function calculateEMIForCar(priceStr) {
    // Convert price string like "2.39 Cr" or "71.60 Lakh" to numeric
    let price = 0;
    if (priceStr.includes('Cr')) {
        price = parseFloat(priceStr) * 10000000;
    } else if (priceStr.includes('Lakh')) {
        price = parseFloat(priceStr) * 100000;
    }
    
    document.getElementById('carPrice').value = price;
    document.getElementById('downPayment').value = price * 0.2; // 20% down payment
    calculateEMI();
    closeDetailsModal();
    window.location.hash = '#emi-section'; // We need to add an id to the EMI section
}

// Back to Top
document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Reveal on Scroll
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);

// Initial Calls
document.addEventListener('DOMContentLoaded', () => {
    renderCars();
    calculateEMI();
    reveal();
});

// Form Submissions (Simulation)
document.getElementById('testDriveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Our representative will contact you shortly to confirm your test drive.');
    closeModal();
});

document.getElementById('enquiryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Your enquiry has been submitted. We will get back to you soon.');
    e.target.reset();
});

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(10,10,10,0.95)';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid var(--primary-gold)';
    }
}
