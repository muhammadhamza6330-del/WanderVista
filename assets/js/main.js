document.addEventListener('DOMContentLoaded', () => {
  initializeLoader();
  renderHeader();
  renderFooter();
  renderHomeSections();
  renderDestinationsPage();
  renderToursPage();
  renderBlogPage();
  renderFavoritesPage();
  renderDestinationDetail();
  renderTourDetail();
  setupForms();
  setupTheme();
  setupBackToTop();
  setupScrollAnimations();
  highlightActiveNav();
});

function initializeLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    window.setTimeout(() => loader.classList.add('hidden'), 700);
  }
}

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  header.innerHTML = `
    <nav class="navbar navbar-expand-lg sticky-top">
      <div class="container">
        <a class="navbar-brand text-primary" href="index.html">WanderVista</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="destinations.html">Destinations</a></li>
            <li class="nav-item"><a class="nav-link" href="tours.html">Tours</a></li>
            <li class="nav-item"><a class="nav-link" href="blog.html">Travel Guides</a></li>
            <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
            <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
            <li class="nav-item"><a class="nav-link" href="favorites.html">Favorites</a></li>
            <li class="nav-item"><a class="btn btn-primary ms-lg-2" href="booking.html">Book Now</a></li>
            <li class="nav-item"><button class="btn btn-outline-secondary btn-sm ms-lg-2" id="theme-toggle"><i class="bi bi-moon-stars"></i></button></li>
          </ul>
        </div>
      </div>
    </nav>`;
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.innerHTML = `
    <footer class="py-5 border-top bg-white">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <h4 class="fw-bold text-primary">WanderVista</h4>
            <p class="text-muted">Premium travel discovery for modern explorers.</p>
          </div>
          <div class="col-lg-4">
            <h5 class="fw-semibold">Quick Links</h5>
            <ul class="list-unstyled text-muted">
              <li><a href="destinations.html" class="text-decoration-none text-muted">Destinations</a></li>
              <li><a href="tours.html" class="text-decoration-none text-muted">Tours</a></li>
              <li><a href="blog.html" class="text-decoration-none text-muted">Travel Guides</a></li>
            </ul>
          </div>
          <div class="col-lg-4">
            <h5 class="fw-semibold">Stay inspired</h5>
            <p class="text-muted">Follow our stories, guides, and curated escapes.</p>
          </div>
        </div>
      </div>
    </footer>`;
}

function renderHomeSections() {
  const featuredDestinations = document.getElementById('featured-destinations');
  const featuredTours = document.getElementById('featured-tours');
  const categoryGrid = document.getElementById('category-grid');
  const blogPreview = document.getElementById('blog-preview');

  if (featuredDestinations) {
    featuredDestinations.innerHTML = travelData.destinations.slice(0, 4).map(destination => cardMarkup(destination, 'destination')).join('');
  }

  if (featuredTours) {
    featuredTours.innerHTML = travelData.tours.slice(0, 3).map(tour => tourCardMarkup(tour)).join('');
  }

  if (categoryGrid) {
    categoryGrid.innerHTML = travelData.categories.slice(0, 6).map((category, index) => `
      <div class="col-md-4 col-lg-2">
        <div class="card text-center p-3 border-0 h-100">
          <div class="display-6 mb-2">${['⛰️','🏖️','🏜️','🏛️','🌲','🏙️'][index]}</div>
          <h4 class="h6 fw-bold">${category}</h4>
          <p class="text-muted small mb-0">Curated travel ideas</p>
        </div>
      </div>`).join('');
  }

  if (blogPreview) {
    blogPreview.innerHTML = travelData.blogPosts.slice(0, 2).map(post => `
      <div class="col-12">
        <div class="card h-100">
          <img src="${post.image}" class="card-image" alt="${post.title}">
          <div class="card-body">
            <p class="text-primary fw-semibold small mb-2">${post.category}</p>
            <h4 class="h6 fw-bold">${post.title}</h4>
            <p class="text-muted small">${post.description}</p>
            <a href="blog.html" class="btn btn-outline-primary btn-sm">Read More</a>
          </div>
        </div>
      </div>`).join('');
  }

  setupFavoriteButtons();
}

function renderDestinationsPage() {
  const grid = document.getElementById('destinations-grid');
  const search = document.getElementById('destinations-search');
  const categoryFilter = document.getElementById('category-filter');
  const budgetFilter = document.getElementById('budget-filter');
  const sortSelect = document.getElementById('sort-select');

  if (!grid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const initialSearch = urlParams.get('search') || '';
  if (search && initialSearch) {
    search.value = initialSearch;
  }

  const categories = ['all', ...new Set(travelData.destinations.map(item => item.category))];
  categoryFilter.innerHTML = categories.map(item => `<option value="${item}">${item === 'all' ? 'All categories' : item}</option>`).join('');

  function renderFilteredDestinations() {
    const query = search?.value.toLowerCase() || '';
    const selectedCategory = categoryFilter?.value || 'all';
    const selectedBudget = budgetFilter?.value || 'all';
    const sortValue = sortSelect?.value || 'featured';

    let list = travelData.destinations.filter(item => {
      const matchesQuery = item.name.toLowerCase().includes(query) || item.country.toLowerCase().includes(query) || item.shortDescription.toLowerCase().includes(query);
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesBudget = selectedBudget === 'all' || item.price <= Number(selectedBudget);
      return matchesQuery && matchesCategory && matchesBudget;
    });

    if (sortValue === 'price') list = list.sort((a, b) => a.price - b.price);
    if (sortValue === 'rating') list = list.sort((a, b) => b.rating - a.rating);

    grid.innerHTML = list.length ? list.map(destination => cardMarkup(destination, 'destination')).join('') : `<div class="col-12"><div class="alert alert-light">No destinations found. Try another search.</div></div>`;
    setupFavoriteButtons();
  }

  search?.addEventListener('input', renderFilteredDestinations);
  categoryFilter?.addEventListener('change', renderFilteredDestinations);
  budgetFilter?.addEventListener('change', renderFilteredDestinations);
  sortSelect?.addEventListener('change', renderFilteredDestinations);

  renderFilteredDestinations();
}

function renderToursPage() {
  const grid = document.getElementById('tours-grid');
  const destinationSelect = document.getElementById('tour-destination');
  const durationSelect = document.getElementById('tour-duration');
  const priceSelect = document.getElementById('tour-price');
  const ratingSelect = document.getElementById('tour-rating');

  if (!grid) return;

  const destinations = ['all', ...new Set(travelData.tours.map(t => t.destination))];
  destinationSelect.innerHTML = destinations.map(item => `<option value="${item}">${item === 'all' ? 'All destinations' : item}</option>`).join('');

  function renderFilteredTours() {
    const selectedDestination = destinationSelect?.value || 'all';
    const selectedDuration = durationSelect?.value || 'all';
    const selectedPrice = priceSelect?.value || 'all';
    const selectedRating = ratingSelect?.value || 'all';

    const filtered = travelData.tours.filter(tour => {
      const matchesDestination = selectedDestination === 'all' || tour.destination === selectedDestination;
      const matchesDuration = selectedDuration === 'all' || (selectedDuration === '3' ? tour.durationDays <= 4 : selectedDuration === '5' ? tour.durationDays <= 6 : tour.durationDays >= 7);
      const matchesPrice = selectedPrice === 'all' || tour.price <= Number(selectedPrice);
      const matchesRating = selectedRating === 'all' || tour.rating >= Number(selectedRating);
      return matchesDestination && matchesDuration && matchesPrice && matchesRating;
    });

    grid.innerHTML = filtered.length ? filtered.map(tour => tourCardMarkup(tour)).join('') : `<div class="col-12"><div class="alert alert-light">No tours found. Try another filter.</div></div>`;
  }

  [destinationSelect, durationSelect, priceSelect, ratingSelect].forEach(element => element?.addEventListener('change', renderFilteredTours));
  renderFilteredTours();
}

function renderBlogPage() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;
  grid.innerHTML = travelData.blogPosts.map(post => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100">
        <img src="${post.image}" class="card-image" alt="${post.title}">
        <div class="card-body">
          <p class="text-primary fw-semibold small mb-2">${post.category}</p>
          <h3 class="h5 fw-bold">${post.title}</h3>
          <p class="text-muted small">${post.description}</p>
          <p class="small text-muted">${post.date}</p>
        </div>
      </div>
    </div>`).join('');
}

function renderFavoritesPage() {
  const grid = document.getElementById('favorites-grid');
  if (!grid) return;
  const favorites = getFavorites();
  const items = travelData.destinations.filter(item => favorites.includes(item.id));
  grid.innerHTML = items.length ? items.map(destination => cardMarkup(destination, 'destination')).join('') : `<div class="col-12"><div class="alert alert-light">You have not saved any destinations yet.</div></div>`;
  setupFavoriteButtons();
}

function renderDestinationDetail() {
  const detail = document.getElementById('destination-detail');
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const destination = travelData.destinations.find(item => item.id === id) || travelData.destinations[0];

  detail.innerHTML = `
    <div class="card overflow-hidden mb-4">
      <img src="${destination.image}" class="w-100" style="height: 420px;" alt="${destination.name}">
    </div>
    <div class="row g-4">
      <div class="col-lg-8">
        <p class="section-label mb-2">Destination Details</p>
        <h1 class="display-5 fw-bold">${destination.name}</h1>
        <p class="text-muted">${destination.country}</p>
        <p class="lead">${destination.overview}</p>
        <div class="mb-4">
          <h3 class="h5 fw-bold">Highlights</h3>
          <div class="d-flex flex-wrap gap-2">
            ${destination.highlights.map(item => `<span class="badge bg-soft text-primary">${item}</span>`).join('')}
          </div>
        </div>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="info-card p-4 rounded-4">
              <h3 class="h6 fw-bold">Best time to visit</h3>
              <p class="mb-0 text-muted">${destination.bestTime}</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card p-4 rounded-4">
              <h3 class="h6 fw-bold">Average budget</h3>
              <p class="mb-0 text-muted">${destination.budget}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="info-card p-4 rounded-4 shadow-sm">
          <h3 class="h5 fw-bold">Why travelers love it</h3>
          <ul class="list-unstyled text-muted">
            ${destination.activities.map(activity => `<li><i class="bi bi-check2-circle text-primary me-2"></i>${activity}</li>`).join('')}
          </ul>
          <a href="booking.html" class="btn btn-primary w-100 mt-3">Book this trip</a>
        </div>
      </div>
    </div>`;
}

function renderTourDetail() {
  const detail = document.getElementById('tour-detail');
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const tour = travelData.tours.find(item => item.id === id) || travelData.tours[0];

  detail.innerHTML = `
    <div class="row g-4">
      <div class="col-lg-8">
        <img src="${tour.image}" class="img-fluid rounded-4 shadow-sm mb-4" alt="${tour.title}" style="height: 420px; width: 100%;">
        <h1 class="display-5 fw-bold">${tour.title}</h1>
        <p class="text-muted">${tour.destination} · ${tour.durationDays} Days / ${tour.durationNights} Nights</p>
        <p class="lead">${tour.overview}</p>
        <h3 class="h5 fw-bold mt-4">Itinerary</h3>
        <ul class="list-group list-group-flush">
          ${tour.itinerary.map(item => `<li class="list-group-item">${item}</li>`).join('')}
        </ul>
      </div>
      <div class="col-lg-4">
        <div class="info-card p-4 rounded-4 shadow-sm">
          <h3 class="h5 fw-bold">Included</h3>
          <ul class="list-unstyled text-muted">
            ${tour.included.map(item => `<li><i class="bi bi-check-circle text-primary me-2"></i>${item}</li>`).join('')}
          </ul>
          <h3 class="h5 fw-bold mt-4">Not Included</h3>
          <ul class="list-unstyled text-muted">
            ${tour.notIncluded.map(item => `<li><i class="bi bi-x-circle text-accent me-2"></i>${item}</li>`).join('')}
          </ul>
          <div class="mt-4">
            <p class="fw-bold mb-1">From $${tour.price}/person</p>
            <p class="text-muted">⭐ ${tour.rating}/5</p>
            <a href="booking.html" class="btn btn-primary w-100">Book This Tour</a>
          </div>
        </div>
      </div>
    </div>`;
}

function setupForms() {
  const bookingForm = document.getElementById('booking-form');
  const contactForm = document.getElementById('contact-form');
  const homeSearchForm = document.getElementById('home-search-form');

  bookingForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.getElementById('booking-feedback');
    const formData = {
      name: document.getElementById('booking-name').value,
      email: document.getElementById('booking-email').value,
      destination: document.getElementById('booking-destination').value,
      date: document.getElementById('booking-date').value,
      message: document.getElementById('booking-message').value
    };

    if (!formData.name || !formData.email || !formData.destination || !formData.message) {
      feedback.innerHTML = '<span class="text-danger">Please fill in all required fields.</span>';
      return;
    }

    const bookings = JSON.parse(localStorage.getItem('wandervista-bookings') || '[]');
    bookings.push(formData);
    localStorage.setItem('wandervista-bookings', JSON.stringify(bookings));
    feedback.innerHTML = '<span class="text-success">Your enquiry has been saved. We will be in touch soon.</span>';
    bookingForm.reset();
  });

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.getElementById('contact-feedback');
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      feedback.innerHTML = '<span class="text-danger">Please complete the form before sending.</span>';
      return;
    }

    feedback.innerHTML = '<span class="text-success">Thanks for reaching out. We will reply shortly.</span>';
    contactForm.reset();
  });

  homeSearchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.getElementById('home-search-input').value.trim();
    if (query) {
      window.location.href = `destinations.html?search=${encodeURIComponent(query)}`;
    }
  });
}

function setupTheme() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  const savedTheme = localStorage.getItem('wandervista-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-theme');
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('wandervista-theme', theme);
  });
}

function setupBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;
  window.addEventListener('scroll', () => {
    button.classList.toggle('show', window.scrollY > 400);
  });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function setupScrollAnimations() {
  const elements = document.querySelectorAll('.card, .info-card, .hero-card, .search-box');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, fill: 'forwards' });
    });
  }, { threshold: 0.15 });
  elements.forEach(element => observer.observe(element));
}

function highlightActiveNav() {
  const currentPage = document.body.dataset.page;
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) link.classList.add('active');
  });
}

function setupFavoriteButtons() {
  document.querySelectorAll('[data-favorite]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.getAttribute('data-favorite');
      toggleFavorite(id);
      const saved = getFavorites();
      button.innerHTML = saved.includes(id) ? '<i class="bi bi-heart-fill"></i>' : '<i class="bi bi-heart"></i>';
      button.classList.toggle('text-danger', saved.includes(id));
    });
  });
}

function toggleFavorite(id) {
  const favorites = getFavorites();
  const updated = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  localStorage.setItem('wandervista-favorites', JSON.stringify(updated));
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('wandervista-favorites') || '[]');
}

function cardMarkup(destination, type) {
  const favorites = getFavorites();
  const isFavorite = favorites.includes(destination.id);
  return `
    <div class="col-md-6 col-lg-3">
      <div class="card h-100">
        <img src="${destination.image}" class="card-image" alt="${destination.name}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h4 class="h5 fw-bold mb-0">${destination.name}</h4>
            <button class="btn btn-link p-0 ${isFavorite ? 'text-danger' : 'text-muted'}" data-favorite="${destination.id}" aria-label="Favorite ${destination.name}">
              <i class="bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
          <p class="text-muted mb-2">${destination.country}</p>
          <p class="text-truncate-3 small text-muted">${destination.shortDescription}</p>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge bg-soft text-primary">⭐ ${destination.rating}</span>
            <span class="fw-semibold">From $${destination.price}</span>
          </div>
          <div class="mt-auto d-flex gap-2">
            <a href="destination-details.html?id=${destination.id}" class="btn btn-primary btn-sm">Explore</a>
            <a href="booking.html" class="btn btn-outline-primary btn-sm">Book</a>
          </div>
        </div>
      </div>
    </div>`;
}

function tourCardMarkup(tour) {
  return `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100">
        <img src="${tour.image}" class="card-image" alt="${tour.title}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h4 class="h5 fw-bold mb-0">${tour.title}</h4>
            <span class="badge bg-soft text-primary">⭐ ${tour.rating}</span>
          </div>
          <p class="text-muted">${tour.destination}</p>
          <p class="text-muted small">${tour.durationDays} Days / ${tour.durationNights} Nights</p>
          <p class="text-muted small">${tour.overview}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <span class="fw-semibold">From $${tour.price}</span>
            <a href="tour-details.html?id=${tour.id}" class="btn btn-primary btn-sm">View Tour</a>
          </div>
        </div>
      </div>
    </div>`;
}
