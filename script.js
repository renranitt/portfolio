/* ========================================
   Typing Effect
   ======================================== */
const typingText = document.getElementById('typingText');
const words = ['Web & Mobile Developer', 'Full-Stack Web Developer', 'QA Tester', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentWord = words[wordIndex];
  const displayed = currentWord.substring(0, charIndex);
  typingText.textContent = displayed;

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(type, 120);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 60);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(type, 800);
  }
}

type();

/* ========================================
   Navigation Active Link
   ======================================== */
const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('main section');

function updateActiveLink() {
  let index = sections.length;
  while (--index && window.scrollY + 120 < sections[index].offsetTop) {}
  navLinks.forEach(link => link.classList.remove('active'));
  const activeLink = Array.from(navLinks).find(link => link.getAttribute('href') === `#${sections[index].id}`);
  if (activeLink) activeLink.classList.add('active');
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

/* ========================================
   Projects & Experience
   ======================================== */
const projectFilters = document.querySelectorAll('[data-project-filter]');
const projectCards = document.querySelectorAll('[data-project-category]');

projectFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.projectFilter;

    projectFilters.forEach(button => {
      button.setAttribute('aria-pressed', String(button === filter));
    });
    projectCards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.projectCategory !== category;
    });
  });
});

document.querySelectorAll('.internship-open').forEach(openButton => {
  const dialog = document.getElementById(openButton.getAttribute('aria-controls'));
  const closeButton = dialog.querySelector('.internship-close');

  openButton.addEventListener('click', () => dialog.showModal());
  closeButton.addEventListener('click', () => dialog.close());
});

/* ========================================
   Contact Form
   ======================================== */
const contactForm = document.querySelector('form');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you! Your message was sent successfully.');
  contactForm.reset();
});

/* ========================================
   Image Modal (existing – zoom on click)
   ======================================== */
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.querySelector('.image-modal-close');
const imageLinks = document.querySelectorAll('.company-image-link, .detail-image-link, .workshop-image-link, .scroll-card');

function openImageModal(src, title) {
  modalImage.src = src;
  modalImage.alt = title || 'Image preview';
  modalCaption.textContent = title || '';
  imageModal.classList.add('open');
  imageModal.setAttribute('aria-hidden', 'false');
}

function closeImageModal() {
  imageModal.classList.remove('open');
  imageModal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
}

imageLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const src = link.dataset.src || link.querySelector('img')?.src;
    const title = link.dataset.title || link.querySelector('img')?.alt || '';
    if (src) {
      openImageModal(src, title);
    }
  });
});

modalClose.addEventListener('click', closeImageModal);
imageModal.addEventListener('click', e => {
  if (e.target === imageModal || e.target.classList.contains('image-modal-backdrop')) {
    closeImageModal();
  }
});

window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && imageModal.classList.contains('open')) {
    closeImageModal();
  }
});

/* ========================================
   Polaroid Gallery
   ======================================== */

// --- 1. Assign random rotations (-6° to +6°) ---
const polaroidCards = document.querySelectorAll('.polaroid-card');

polaroidCards.forEach(card => {
  const rot = (Math.random() * 12 - 6).toFixed(1);
  card.style.setProperty('--rot', rot + 'deg');
  // Set initial transform so cards sit rotated before scroll reveal
  card.style.transform = `translateY(30px) rotate(${rot}deg)`;
});

// --- 2. Intersection Observer for staggered scroll animation ---
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('polaroid-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  polaroidCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 120}ms`;
    observer.observe(card);
  });
} else {
  // Fallback: show all immediately
  polaroidCards.forEach(card => card.classList.add('polaroid-visible'));
}

// --- 3. Polaroid Detail Modal ---
const polaroidModal = document.getElementById('polaroidModal');
const polaroidBackdrop = polaroidModal.querySelector('.polaroid-modal-backdrop');
const polaroidClose = polaroidModal.querySelector('.polaroid-modal-close');
const polaroidModalImage = document.getElementById('polaroidModalImage');
const polaroidModalTitle = document.getElementById('polaroidModalTitle');
const polaroidModalDate = document.getElementById('polaroidModalDate');
const polaroidModalDesc = document.getElementById('polaroidModalDesc');
const polaroidModalSkills = document.getElementById('polaroidModalSkills');
const polaroidModalAchievements = document.getElementById('polaroidModalAchievements');

function openPolaroidModal(card) {
  const title = card.dataset.title || '';
  const date = card.dataset.date || '';
  const desc = card.dataset.description || '';
  const skills = card.dataset.skills || '';
  const achievements = card.dataset.achievements || '';
  const imageSrc = card.dataset.image || card.querySelector('img')?.src || '';
  const imageAlt = card.dataset.imageAlt || title;

  polaroidModalImage.src = imageSrc;
  polaroidModalImage.alt = imageAlt;
  polaroidModalTitle.textContent = title;
  polaroidModalDate.textContent = date ? `📅 ${date}` : '';
  polaroidModalDesc.textContent = desc;
  // Render skills as animated chips
  if (polaroidModalSkills && skills) {
    const skillArray = skills.split(', ');
    polaroidModalSkills.innerHTML = '';
    polaroidModalSkills.className = 'polaroid-skill-chips';
    skillArray.forEach((skill, i) => {
      const chip = document.createElement('span');
      chip.className = 'polaroid-skill-chip';
      chip.textContent = skill;
      chip.style.animationDelay = `${i * 60}ms`;
      polaroidModalSkills.appendChild(chip);
    });
  }
  polaroidModalAchievements.textContent = achievements || '—';

  polaroidModal.classList.add('open');
  polaroidModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePolaroidModal() {
  polaroidModal.classList.remove('open');
  polaroidModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

polaroidCards.forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    openPolaroidModal(card);
  });
});

polaroidClose.addEventListener('click', closePolaroidModal);
polaroidBackdrop.addEventListener('click', closePolaroidModal);

window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && polaroidModal.classList.contains('open')) {
    closePolaroidModal();
  }
});
