// Service data with image URLs
const services = [
    {
        id: 1,
        title: "Web Development",
        description: "Custom web solutions tailored to your business needs with modern technologies.",
        category: "tech",
        price: "$999+",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "UI/UX Design",
        description: "User-centered design that enhances user experience and engagement.",
        category: "design",
        price: "$799+",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Mobile App Development",
        description: "Native and cross-platform mobile applications for iOS and Android.",
        category: "tech",
        price: "$1,499+",
        image: "https://images.unsplash.com/photo-1551650992-ee4fd47df41f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Brand Identity",
        description: "Create a memorable brand that stands out in the competitive market.",
        category: "design",
        price: "$699+",
        image: "https://images.unsplash.com/photo-1567446537736-70f0c0d7d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Digital Marketing",
        description: "Data-driven marketing strategies to grow your online presence.",
        category: "business",
        price: "$899+",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Business Consulting",
        description: "Expert advice to optimize operations and maximize profitability.",
        category: "business",
        price: "$1,299+",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "E-commerce Solutions",
        description: "Build scalable online stores with seamless payment integrations.",
        category: "tech",
        price: "$1,199+",
        image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Cloud Services",
        description: "Secure and scalable cloud infrastructure for your business needs.",
        category: "tech",
        price: "$899+",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

// DOM Elements
const servicesContainer = document.getElementById('services-container');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderServices(services);
    setupEventListeners();
});

// Render services to the page with images
function renderServices(servicesToRender) {
    servicesContainer.innerHTML = '';
    
    servicesToRender.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.classList.add('service-card');
        
        serviceCard.innerHTML = `
            <div class="service-image">
                <img src="${service.image}" alt="${service.title}">
            </div>
            <div class="service-content">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <div class="service-meta">
                    <span class="price">${service.price}</span>
                    <span class="category">${service.category.charAt(0).toUpperCase() + service.category.slice(1)}</span>
                </div>
            </div>
        `;
        
        servicesContainer.appendChild(serviceCard);
    });
}

// Set up event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter services
            const filter = button.dataset.filter;
            let filteredServices;
            
            if (filter === 'all') {
                filteredServices = services;
            } else {
                filteredServices = services.filter(service => service.category === filter);
            }
            
            renderServices(filteredServices);
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // CTA buttons
    document.querySelectorAll('.primary-button, .cta-button, .secondary-button').forEach(button => {
        button.addEventListener('click', () => {
            alert('Thank you for your interest! Our team will contact you shortly.');
        });
    });
}