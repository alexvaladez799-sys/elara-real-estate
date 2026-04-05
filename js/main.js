/**
 * ELARA REAL ESTATE — Main JavaScript
 * Victoria Lane · Los Angeles Luxury Real Estate
 *
 * Sections:
 * 1. Property Data
 * 2. Loader
 * 3. Scroll Progress Bar
 * 4. Custom Cursor
 * 5. Navigation (sticky + mobile menu)
 * 6. Hero Parallax
 * 7. Scroll Reveal (IntersectionObserver)
 * 8. Stat Counters
 * 9. Property Cards & Filtering
 * 10. Property Modal
 * 11. Testimonials Nav
 * 12. Contact Form
 * 13. Mobile Sticky Bar
 * 14. GSAP Enhancements (if available)
 */

'use strict';

/* ── 1. PROPERTY DATA ──────────────────────────────── */

const PROPERTIES = [
  {
    id: 1,
    title: 'Modern Luxury Estate',
    address: '12847 Vista Del Mar Drive',
    neighborhood: 'Beverly Hills, CA',
    price: '$4,850,000',
    status: 'For Sale',
    beds: 5,
    baths: '5.5',
    sqft: '6,200',
    garage: 3,
    year: 2021,
    lotSize: '0.82 acres',
    description:
      'A masterpiece of contemporary architecture, this five-bedroom estate seamlessly merges indoor and outdoor living across 6,200 square feet of thoughtfully curated space. Floor-to-ceiling glass walls frame sweeping canyon views, while the chef\'s kitchen and resort-style pool create an environment designed for both intimate gatherings and grand entertaining.',
    features: [
      'Infinity Pool & Spa',
      'Home Theater',
      'Chef\'s Kitchen',
      'Wine Cellar',
      'Smart Home System',
      'Guest Casita',
      '3-Car Garage',
      'Panoramic Views',
    ],
    images: [
      'modern_luxury_front.png',
      'modern_luxury_living_room.png',
      'modern_luxury_kitchen.png',
      'modern_luxury_back.png',
      'modern_luxury_garage.png',
    ],
  },
  {
    id: 2,
    title: 'Mediterranean Villa',
    address: '8934 Paloma Court',
    neighborhood: 'Bel Air, CA',
    price: '$3,750,000',
    status: 'Just Listed',
    beds: 4,
    baths: '4',
    sqft: '5,100',
    garage: 2,
    year: 2018,
    lotSize: '0.65 acres',
    description:
      'Timeless Mediterranean elegance defines this impeccably maintained four-bedroom villa nestled within the gates of Bel Air. Hand-crafted stone details, arched doorways, and a lushly landscaped courtyard evoke the architecture of the Italian Riviera, while every interior surface reflects a commitment to the finest materials and craftsmanship.',
    features: [
      'Private Courtyard',
      'Barrel-Vaulted Ceilings',
      'Imported Stone Floors',
      'Formal Dining Room',
      'Library / Study',
      'Saltwater Pool',
      'Outdoor Kitchen',
      'Gated Entry',
    ],
    images: [
      'mediterranean_front.png',
      'mediterranean_great_room.png',
      'mediterranean_dining_room.png',
      'mediterranean_back.png',
      'mediterranean_garage.png',
    ],
  },
  {
    id: 3,
    title: 'Colonial Manor',
    address: '2301 Ridgewood Estate Drive',
    neighborhood: 'Pacific Palisades, CA',
    price: '$2,950,000',
    status: 'For Sale',
    beds: 5,
    baths: '4',
    sqft: '4,800',
    garage: 2,
    year: 2016,
    lotSize: '0.54 acres',
    description:
      'Classic East Coast colonial architecture meets California lifestyle in this extraordinary five-bedroom manor. Commanding street presence, a grand two-story entry, and formal reception rooms give way to casual family spaces and a sweeping rear yard — a rare offering in one of the Westside\'s most sought-after family neighborhoods.',
    features: [
      'Grand Entry Foyer',
      'Formal Living & Dining',
      'Chef\'s Kitchen',
      'Master Suite Retreat',
      'Bonus / Media Room',
      'Pergola & Patio',
      'Vegetable Garden',
      'Prime School District',
    ],
    images: [
      'colonial_front.png',
      'colonial_living_room.png',
      'colonial_bedroom.png',
      'colonial_back.png',
      'colonial_garage.png',
    ],
  },
  {
    id: 4,
    title: 'Farmhouse Estate',
    address: '7841 Sunset Ridge Lane',
    neighborhood: 'Malibu, CA',
    price: '$2,200,000',
    status: 'Under Contract',
    beds: 4,
    baths: '3',
    sqft: '3,900',
    garage: 2,
    year: 2019,
    lotSize: '1.2 acres',
    description:
      'Where rustic warmth meets refined luxury, this four-bedroom farmhouse estate sits on over an acre of Malibu hillside. Wide-plank oak floors, shiplap walls, and an open-concept great room create the quintessential California farmhouse atmosphere — enhanced by professional-grade appliances, a wraparound porch, and spectacular mountain views.',
    features: [
      'Wide-Plank Oak Floors',
      'Wraparound Porch',
      'Mountain Views',
      'Open Great Room',
      'Professional Range',
      'Shiplap Detailing',
      'Barn & Workshop',
      '1+ Acre Grounds',
    ],
    images: [
      'farmhouse_front.png',
      'farmhouse_living_room.png',
      'farmhouse_kitchen.png',
      'farmhouse_back.png',
      'farmhouse_garage.png',
    ],
  },
];


/* ── HELPERS ──────────────────────────────────────── */

/** Throttle a function call */
function throttle(fn, ms) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn.apply(this, args);
    }
  };
}

/** Ease-out animation for counters */
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/** Animate a numeric counter */
function animateCounter(el) {
  const target  = parseFloat(el.dataset.target) || 0;
  const prefix  = el.dataset.prefix  || '';
  const suffix  = el.dataset.suffix  || '';
  const decimal = parseInt(el.dataset.decimal) || 0;
  const duration = 1800;
  const start    = performance.now();

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = easeOutExpo(progress);
    const current  = target * eased;
    el.textContent = prefix + current.toFixed(decimal) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}


/* ── 2. LOADER ────────────────────────────────────── */

function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Hide loader once page is ready (min 2s for brand moment)
  const hideLoader = () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 200);
  };

  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 1800);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 1800));
  }
}


/* ── 3. SCROLL PROGRESS BAR ───────────────────────── */

function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  const update = throttle(() => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const progress     = docHeight > 0 ? scrollTop / docHeight : 0;
    bar.style.transform = `scaleX(${progress})`;
  }, 16);

  window.addEventListener('scroll', update, { passive: true });
}


/* ── 4. CUSTOM CURSOR ─────────────────────────────── */

function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor || window.matchMedia('(max-width: 1024px)').matches) return;

  const dot    = cursor.querySelector('.cursor__dot');
  const ring   = cursor.querySelector('.cursor__ring');
  const label  = cursor.querySelector('.cursor__label');

  let mouseX = -100, mouseY = -100;
  let ringX  = -100, ringY  = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    label.style.transform = `translate(${ringX + 16}px, ${ringY - 28}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Expand on hoverable elements
  document.querySelectorAll('a, button, .property-card, [data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('cursor--expand');
      const cursorText = el.dataset.cursor;
      if (cursorText) {
        label.textContent = cursorText;
        cursor.classList.add('cursor--label');
      }
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor--expand', 'cursor--label');
    });
  });
}


/* ── 5. NAVIGATION ────────────────────────────────── */

function initNav() {
  const nav      = document.getElementById('navbar');
  const burger   = document.getElementById('navBurger');
  const menu     = document.getElementById('mobileMenu');
  const closeBtn = document.getElementById('mobileClose');
  const links    = document.querySelectorAll('.mobile-menu__link, .nav__link');

  if (!nav) return;

  // Scroll state
  const onScroll = throttle(() => {
    if (window.scrollY > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }, 50);

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const updateActiveLink = throttle(() => {
    const scrollY = window.scrollY + 120;
    sections.forEach((section) => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');
      const navLink = document.querySelector(`.nav__link[href="#${id}"]`);
      if (navLink) {
        navLink.classList.toggle('active', scrollY >= top && scrollY < bottom);
      }
    });
  }, 100);
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // Mobile menu open
  function openMenu() {
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  // Mobile menu close
  function closeMenu() {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger?.addEventListener('click', () => {
    menu.classList.contains('open') ? closeMenu() : openMenu();
  });
  closeBtn?.addEventListener('click', closeMenu);
  menu?.querySelector('.mobile-menu__backdrop')?.addEventListener('click', closeMenu);

  // Close on link click + smooth scroll
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        closeMenu();
        const target = document.querySelector(href);
        if (target) {
          const offset = parseInt(getComputedStyle(document.documentElement)
            .getPropertyValue('--nav-h')) || 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // Keyboard close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });
}


/* ── 6. HERO PARALLAX ─────────────────────────────── */

function initHeroParallax() {
  const bg = document.getElementById('heroBg');
  if (!bg) return;

  const update = throttle(() => {
    const scrollY = window.scrollY;
    const heroH   = document.querySelector('.hero')?.offsetHeight || window.innerHeight;
    if (scrollY > heroH) return;
    const shift = scrollY * 0.3;
    bg.style.transform = `translateY(${shift}px)`;
  }, 16);

  window.addEventListener('scroll', update, { passive: true });
}


/* ── 7. SCROLL REVEAL ─────────────────────────────── */

function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-fade'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}


/* ── 8. STAT COUNTERS ─────────────────────────────── */

function initCounters() {
  const counterEls = document.querySelectorAll('[data-target]');
  const countersStarted = new WeakSet();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersStarted.has(entry.target)) {
          countersStarted.add(entry.target);
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counterEls.forEach((el) => observer.observe(el));
}


/* ── 9. PROPERTY CARDS & FILTERING ───────────────── */

function initListings() {
  const grid    = document.getElementById('listingsGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!grid) return;

  // Card reveal on scroll
  const cards = grid.querySelectorAll('.property-card');
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );
  cards.forEach((card) => cardObserver.observe(card));

  // Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show && !card.classList.contains('visible')) {
          setTimeout(() => card.classList.add('visible'), 50);
        }
      });
    });
  });

  // Open modal on card click
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      const prop = PROPERTIES.find((p) => p.id === id);
      if (prop) openModal(prop);
    });
  });
}


/* ── 10. PROPERTY MODAL ───────────────────────────── */

let currentGalleryIndex = 0;
let currentImages       = [];

function openModal(property) {
  const modal     = document.getElementById('propertyModal');
  if (!modal) return;

  // Populate
  document.getElementById('modalBadge').textContent   = property.status;
  document.getElementById('modalPrice').textContent   = property.price;
  document.getElementById('modalTitle').textContent   = property.title;
  document.getElementById('modalAddress').textContent = `${property.address}, ${property.neighborhood}`;
  document.getElementById('modalDesc').textContent    = property.description;

  // Specs
  const specsEl = document.getElementById('modalSpecs');
  specsEl.innerHTML = `
    <div class="modal__spec">
      <span class="modal__spec-val">${property.beds}</span>
      <span class="modal__spec-label">Bedrooms</span>
    </div>
    <div class="modal__spec">
      <span class="modal__spec-val">${property.baths}</span>
      <span class="modal__spec-label">Bathrooms</span>
    </div>
    <div class="modal__spec">
      <span class="modal__spec-val">${property.sqft}</span>
      <span class="modal__spec-label">Sq Ft</span>
    </div>
    <div class="modal__spec">
      <span class="modal__spec-val">${property.garage}</span>
      <span class="modal__spec-label">Garage</span>
    </div>
    <div class="modal__spec">
      <span class="modal__spec-val">${property.year}</span>
      <span class="modal__spec-label">Year Built</span>
    </div>
    <div class="modal__spec">
      <span class="modal__spec-val">${property.lotSize}</span>
      <span class="modal__spec-label">Lot Size</span>
    </div>
  `;

  // Features
  const featuresEl = document.getElementById('modalFeatures');
  featuresEl.innerHTML = property.features
    .map((f) => `<span class="modal__feature">${f}</span>`)
    .join('');

  // Gallery
  currentImages       = property.images;
  currentGalleryIndex = 0;
  updateGallery();

  const thumbsEl = document.getElementById('modalThumbs');
  thumbsEl.innerHTML = property.images
    .map(
      (img, i) =>
        `<img src="${img}" alt="Property photo ${i + 1}" class="modal__thumb${i === 0 ? ' active' : ''}"
              role="listitem" tabindex="0" data-index="${i}" />`
    )
    .join('');

  thumbsEl.querySelectorAll('.modal__thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      currentGalleryIndex = parseInt(thumb.dataset.index);
      updateGallery();
    });
    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        thumb.click();
      }
    });
  });

  // Badge color for status
  const badgeEl = document.getElementById('modalBadge');
  if (property.status === 'Just Listed') {
    badgeEl.style.background = '#2D5E40';
    badgeEl.style.color = '#fff';
  } else if (property.status === 'Under Contract') {
    badgeEl.style.background = '#9A9690';
    badgeEl.style.color = '#fff';
  } else {
    badgeEl.style.background = '';
    badgeEl.style.color = '';
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Focus trap
  setTimeout(() => {
    const closeBtn = document.getElementById('modalClose');
    closeBtn?.focus();
  }, 100);
}

function closeModal() {
  const modal = document.getElementById('propertyModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function updateGallery() {
  const mainImg = document.getElementById('modalMainImg');
  const thumbs  = document.querySelectorAll('.modal__thumb');

  if (!mainImg || !currentImages.length) return;

  mainImg.style.opacity = '0';
  setTimeout(() => {
    mainImg.src = currentImages[currentGalleryIndex];
    mainImg.alt = `Property photo ${currentGalleryIndex + 1}`;
    mainImg.style.opacity = '1';
  }, 200);

  thumbs.forEach((t, i) => t.classList.toggle('active', i === currentGalleryIndex));
}

function initModal() {
  const modal     = document.getElementById('propertyModal');
  const closeBtn  = document.getElementById('modalClose');
  const backdrop  = document.getElementById('modalBackdrop');
  const prevBtn   = document.getElementById('galleryPrev');
  const nextBtn   = document.getElementById('galleryNext');

  if (!modal) return;

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  prevBtn?.addEventListener('click', () => {
    currentGalleryIndex =
      (currentGalleryIndex - 1 + currentImages.length) % currentImages.length;
    updateGallery();
  });

  nextBtn?.addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % currentImages.length;
    updateGallery();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape')     closeModal();
    if (e.key === 'ArrowLeft')  prevBtn?.click();
    if (e.key === 'ArrowRight') nextBtn?.click();
  });

  // Modal form submit
  const modalForm = document.getElementById('modalForm');
  modalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = modalForm.querySelector('button[type="submit"]');
    if (btn) btn.textContent = 'Request Sent ✓';
    setTimeout(() => { if (btn) btn.textContent = 'Request a Showing'; }, 3000);
  });
}


/* ── 11. TESTIMONIALS NAV ─────────────────────────── */

function initTestimonials() {
  const track    = document.getElementById('testimonialsTrack');
  const prevBtn  = document.getElementById('testPrev');
  const nextBtn  = document.getElementById('testNext');
  const dots     = document.querySelectorAll('.testimonials-dot');
  if (!track) return;

  const cards  = track.querySelectorAll('.testimonial-card');
  let current  = 0;
  const total  = cards.length;

  // On desktop all cards are visible — only manage dots/highlight
  function updateActive(index) {
    current = (index + total) % total;
    dots.forEach((d, i) => {
      d.classList.toggle('testimonials-dot--active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });

    // On mobile scroll to card
    if (window.innerWidth < 768) {
      cards[current].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  prevBtn?.addEventListener('click', () => updateActive(current - 1));
  nextBtn?.addEventListener('click', () => updateActive(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => updateActive(i)));

  // Auto-advance every 6s
  let autoPlay = setInterval(() => updateActive(current + 1), 6000);
  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => updateActive(current + 1), 6000);
  });
}


/* ── 12. CONTACT FORM ─────────────────────────────── */

function initContactForm() {
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const success   = document.getElementById('formSuccess');
  if (!form) return;

  // Input validation helpers
  function showError(input, message) {
    input.style.borderColor = '#C0392B';
    let errEl = input.nextElementSibling;
    if (!errEl || !errEl.classList.contains('field-error')) {
      errEl = document.createElement('span');
      errEl.className = 'field-error';
      errEl.style.cssText = 'font-size:0.72rem;color:#C0392B;margin-top:0.25rem;display:block;';
      input.parentNode.appendChild(errEl);
    }
    errEl.textContent = message;
  }

  function clearError(input) {
    input.style.borderColor = '';
    const errEl = input.nextElementSibling;
    if (errEl && errEl.classList.contains('field-error')) errEl.remove();
  }

  // Live validation on blur
  form.querySelectorAll('.form-input[required]').forEach((input) => {
    input.addEventListener('blur', () => {
      if (!input.value.trim()) {
        showError(input, 'This field is required');
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        showError(input, 'Please enter a valid email address');
      } else {
        clearError(input);
      }
    });
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll('.form-input[required]').forEach((input) => {
      if (!input.value.trim()) {
        showError(input, 'This field is required');
        valid = false;
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        showError(input, 'Please enter a valid email address');
        valid = false;
      }
    });

    if (!valid) return;

    // Loading state
    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;

    // Simulate network call
    await new Promise((r) => setTimeout(r, 1400));

    submitBtn.classList.remove('btn--loading');
    submitBtn.disabled = false;
    form.reset();
    success.classList.add('visible');
    success.setAttribute('aria-live', 'polite');

    setTimeout(() => success.classList.remove('visible'), 6000);
  });
}


/* ── 13. MOBILE STICKY BAR ────────────────────────── */

function initMobileSticky() {
  const sticky = document.getElementById('mobileSticky');
  if (!sticky) return;

  const THRESHOLD = 500;
  let shown = false;

  const check = throttle(() => {
    const shouldShow = window.scrollY > THRESHOLD;
    if (shouldShow !== shown) {
      shown = shouldShow;
      sticky.setAttribute('aria-hidden', String(!shown));
      if (shown) sticky.classList.add('visible');
    }
  }, 100);

  window.addEventListener('scroll', check, { passive: true });
}


/* ── 14. GSAP ENHANCEMENTS ────────────────────────── */

function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero content stagger (supplements CSS animations with smoother entrance)
  gsap.set('.hero__content > *', { clearProps: 'all' });

  // Stats section — number reveal with scale
  gsap.fromTo(
    '.stats__num',
    { scale: 0.8, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: '.stats',
        start: 'top 70%',
      },
    }
  );

  // Agent section image subtle zoom
  gsap.fromTo(
    '.agent__img',
    { scale: 1.06 },
    {
      scale: 1,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.agent',
        start: 'top 80%',
      },
    }
  );

  // Section titles — slight clip reveal
  document.querySelectorAll('.section-title').forEach((title) => {
    gsap.fromTo(
      title,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
        },
      }
    );
  });

  // CTA banner text reveal
  gsap.fromTo(
    '.cta-banner__title',
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.cta-banner',
        start: 'top 70%',
      },
    }
  );

  // Testimonial cards entrance
  gsap.fromTo(
    '.testimonial-card',
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.testimonials-track',
        start: 'top 75%',
      },
    }
  );

  // Service cards entrance
  gsap.fromTo(
    '.service-card',
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 75%',
      },
    }
  );

  // Footer reveal
  gsap.fromTo(
    '.footer__grid > *',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.footer__top',
        start: 'top 85%',
      },
    }
  );
}


/* ── INIT ─────────────────────────────────────────── */

function init() {
  initLoader();
  initScrollProgress();
  initCursor();
  initNav();
  initHeroParallax();
  initScrollReveal();
  initCounters();
  initListings();
  initModal();
  initTestimonials();
  initContactForm();
  initMobileSticky();

  // GSAP after scripts load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGSAP);
  } else {
    initGSAP();
  }
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
