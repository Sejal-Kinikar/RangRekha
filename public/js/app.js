
const money = n => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(Number(n));

const fallbackPackages = [
  {
    id: 1,
    name: 'Bridal Mehendi Package',
    price: 3000,
    description: 'A beautiful and detailed mehendi experience for the bride.',
    duration: '3–4 hours',
    includes: 'Full hands bridal design;Feet mehendi;Personalized motifs',
    featured: true
  },
  {
    id: 2,
    name: 'Arabic Mehendi Package',
    price: 1500,
    description: 'Elegant Arabic patterns with a graceful finish.',
    duration: '1–2 hours',
    includes: 'Arabic designs;Front and back hand;Custom pattern'
  },
  {
    id: 3,
    name: 'Engagement Mehendi Package',
    price: 2000,
    description: 'Special mehendi artistry for your engagement celebration.',
    duration: '2–3 hours',
    includes: 'Engagement designs;Personalized motifs;Both hands'
  },
  {
    id: 4,
    name: 'Feet Mehendi Package',
    price: 1000,
    description: 'Traditional and elegant mehendi designs for the feet.',
    duration: '1 hour',
    includes: 'Feet design;Traditional motifs;Customized pattern'
  }
];

const fallbackGallery = [
  {
    id: 'f1',
    title: 'Bridal Bloom',
    category: 'Bridal',
    image_url: '/images/mehendi1.jpg',
    description: 'Intricate bridal mehendi design'
  },
  {
    id: 'f2',
    title: 'Arabic Flow',
    category: 'Arabic',
    image_url: '/images/mehendi2.jpg',
    description: 'Elegant Arabic mehendi patterns'
  },
  {
    id: 'f3',
    title: 'Traditional Motifs',
    category: 'Traditional',
    image_url: '/images/mehendi3.jpg',
    description: 'Beautiful traditional mehendi'
  },
  {
    id: 'f4',
    title: 'Feet Mehendi',
    category: 'Feet',
    image_url: '/images/feet-mehendi.jpg',
    description: 'Beautiful bridal feet mehendi design'
  },
  {
    id: 'f5',
    title: 'Engagement Mehendi',
    category: 'Engagement',
    image_url: '/images/engagement-mehendi.jpg',
    description: 'Elegant mehendi for engagement celebrations'
  },
  {
    id: 'f6',
    title: 'Bridal Mehendi 1',
    category: 'Bridal',
    image_url: '/images/bridal1.jpg',
    description: 'Beautiful bridal mehendi design'
  },
  {
    id: 'f7',
    title: 'Bridal Mehendi 2',
    category: 'Bridal',
    image_url: '/images/bridal2.jpg',
    description: 'Elegant bridal mehendi design'
  },
  {
    id: 'f8',
    title: 'Bridal Mehendi 3',
    category: 'Bridal',
    image_url: '/images/bridal3.jpg',
    description: 'Intricate bridal mehendi design'
  },
  {
    id: 'f9',
    title: 'Bridal Mehendi 4',
    category: 'Bridal',
    image_url: '/images/bridal4.jpg',
    description: 'Traditional bridal mehendi design'
  },
  {
    id: 'f10',
    title: 'Bridal Mehendi 5',
    category: 'Bridal',
    image_url: '/images/bridal5.jpg',
    description: 'Special bridal mehendi design'
  },
  {
    id: 'f11',
    title: 'Arabic Mehendi 1',
    category: 'Arabic',
    image_url: '/images/arabic1.jpg',
    description: 'Elegant Arabic mehendi design'
  },
  {
    id: 'f12',
    title: 'Arabic Mehendi 2',
    category: 'Arabic',
    image_url: '/images/arabic2.jpg',
    description: 'Beautiful Arabic mehendi pattern'
  },
  {
    id: 'f13',
    title: 'Arabic Mehendi 3',
    category: 'Arabic',
    image_url: '/images/arabic3.jpg',
    description: 'Stylish Arabic mehendi design'
  },
  {
    id: 'f14',
    title: 'Arabic Mehendi 4',
    category: 'Arabic',
    image_url: '/images/arabic4.jpg',
    description: 'Graceful Arabic mehendi pattern'
  }
];

let galleryItems = [];
let allPackages = [];
let selectedGalleryCategory = 'All';

async function getJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('API unavailable');
  }

  return response.json();
}

// PRICE FILTER FUNCTION
function matchesPrice(price, range) {
  const amount = Number(price);

  if (!Number.isFinite(amount) || amount <= 0) {
    return false;
  }

  if (range === 'All') return true;
  if (range === 'under1000') return amount < 1000;
  if (range === '1000-2500') return amount >= 1000 && amount <= 2500;
  if (range === '2500-5000') return amount > 2500 && amount <= 5000;
  if (range === 'above5000') return amount > 5000;

  return true;
}

// GALLERY RENDER
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const priceFilter = document.getElementById('galleryPriceFilter');

  const selectedPrice = priceFilter ? priceFilter.value : 'All';

  const list = galleryItems.filter(item => {
    const categoryMatches =
      selectedGalleryCategory === 'All' ||
      item.category === selectedGalleryCategory;

    const priceMatches = matchesPrice(item.price, selectedPrice);

    return categoryMatches && priceMatches;
  });

  grid.innerHTML = list.map(item => {
    const price = Number(item.price);

    const priceHTML =
      Number.isFinite(price) && price > 0
        ? `<p class="design-price">${money(price)}</p>`
        : '<p class="design-price">Price on request</p>';

    return `
      <article class="gallery-card">

        <img
          loading="lazy"
          src="${escapeHTML(item.image_url)}"
          alt="${escapeHTML(item.title)}"
        >

        <div class="card-caption">

          <small>${escapeHTML(item.category)}</small>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.description || 'Made with love and care.')}</p>

          ${priceHTML}

        </div>

      </article>
    `;
  }).join('') || '<p class="empty">No designs found in this price range.</p>';
}

// PACKAGE RENDER
function renderPackages(items, updateSelect = false) {
  const grid = document.getElementById('packageGrid');

  grid.innerHTML = items.map(p => `
    <article class="package-card ${p.featured ? 'featured' : ''}">

      ${p.featured ? '<span class="tag">POPULAR</span>' : ''}

      <p class="eyebrow">RANG REKHA EDIT</p>

      <h3>${escapeHTML(p.name)}</h3>

      <div class="price">
        ${money(p.price)}
        <small>/ package</small>
      </div>

      <p>${escapeHTML(p.description)}</p>

      <p><b>Duration:</b> ${escapeHTML(p.duration)}</p>

      <ul>
        ${escapeHTML(p.includes).split(';').map(i => `<li>${i.trim()}</li>`).join('')}
      </ul>

      <a class="btn btn-outline" href="#booking" data-package="${p.id}">
        Choose Package ↗
      </a>

    </article>
  `).join('') || '<p class="empty">No packages found in this price range.</p>';

  // Keep all packages in the booking dropdown.
  if (updateSelect) {
    const select = document.getElementById('packageSelect');

    if (select) {
      select.innerHTML =
        '<option value="">Select a package</option>' +
        allPackages.map(p => `
          <option value="${p.id}">
            ${escapeHTML(p.name)} — ${money(p.price)}
          </option>
        `).join('');
    }
  }

  // CHOOSE PACKAGE BUTTONS
  document.querySelectorAll('[data-package]').forEach(a => {
    a.addEventListener('click', () => {
      const select = document.getElementById('packageSelect');

      if (select) {
        select.value = a.dataset.package;
      }
    });
  });
}

// HTML ESCAPE
function escapeHTML(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// FILTER PACKAGES
function filterPackages() {
  const priceFilter = document.getElementById('packagePriceFilter');

  const selectedPrice = priceFilter ? priceFilter.value : 'All';

  const filtered = allPackages.filter(p =>
    matchesPrice(p.price, selectedPrice)
  );

  renderPackages(filtered);
}

// INITIALIZATION
async function init() {

  // FOOTER YEAR
  document.getElementById('year').textContent =
    new Date().getFullYear();

  // LOAD GALLERY
  try {
    galleryItems = await getJSON('/api/gallery');

    if (!galleryItems.length) {
      galleryItems = fallbackGallery;
    }
  } catch {
    galleryItems = fallbackGallery;
  }

  renderGallery();

  // CATEGORY FILTER
  document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', () => {

      document.querySelectorAll('.filter').forEach(b => {
        b.classList.remove('active');
      });

      btn.classList.add('active');

      selectedGalleryCategory = btn.dataset.filter;

      renderGallery();
    });
  });

  // GALLERY PRICE FILTER
  const galleryPriceFilter =
    document.getElementById('galleryPriceFilter');

  if (galleryPriceFilter) {
    galleryPriceFilter.addEventListener('change', renderGallery);
  }

  // LOAD PACKAGES
  try {
    allPackages = await getJSON('/api/packages');

    if (!allPackages.length) {
      allPackages = fallbackPackages;
    }
  } catch {
    allPackages = fallbackPackages;
  }

  renderPackages(allPackages, true);

  // PACKAGE PRICE FILTER
  const packagePriceFilter =
    document.getElementById('packagePriceFilter');

  if (packagePriceFilter) {
    packagePriceFilter.addEventListener('change', filterPackages);
  }

  // MOBILE NAVIGATION
  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  document.querySelectorAll('#navLinks a').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('open');
    });
  });

  // EVENT DATE
  const dateInput = document.getElementById('eventDate');

  if (dateInput) {
    dateInput.min = new Date().toISOString().slice(0, 10);
  }

  // BOOKING FORM
  const bookingForm = document.getElementById('bookingForm');
  const bookingMessage = document.getElementById('bookingMessage');

  if (bookingForm && bookingMessage) {

    bookingForm.addEventListener('submit', async function (e) {

      e.preventDefault();

      const form = e.currentTarget;

      const payload = Object.fromEntries(
        new FormData(form).entries()
      );

      bookingMessage.textContent = 'Submitting your request...';
      bookingMessage.style.color = '#a34750';

      const submitButton = form.querySelector('button[type="submit"]');

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
      }

      try {

        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || data.message || 'Booking submission failed.'
          );
        }

        bookingMessage.textContent =
          'Booking request submitted! The artist will contact you to confirm.';

        bookingMessage.style.color = '#287447';

        form.reset();

        if (dateInput) {
          dateInput.min = new Date().toISOString().slice(0, 10);
        }

      } catch (error) {

        bookingMessage.textContent =
          error.message + ' Please try again.';

        bookingMessage.style.color = '#a34750';

      } finally {

        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = 'Send Booking Request ↗';
        }

      }

    });

  }

}

init();
