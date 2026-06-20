const imageList = [
  'image1.jpg',
  'image2.jpg',
  'image3.jpg',
  'image4.jpg',
  'image5.jpg',
  'image6.jpg',
  'image7.jpg',
  'image8.jpg',
  'image9.jpg',
  'image10.jpg',
  'image11.jpg',
  'image16.jpg',
  'image14.jpg',
  'image15.jpg'
];

let currentIndex = 0;

const slideBg = document.getElementById('pageBg');
const intro = document.getElementById('introScreen');
const main = document.getElementById('invitation');
const envelope = document.getElementById('envelope');
const envelopeSeal = document.getElementById('envelopeSeal');
const openBtn = document.getElementById('openBtn');

const carouselTrack = document.getElementById('carouselTrack');
const carouselDots = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const attendBtn = document.getElementById('attendBtn');
const notAttendBtn = document.getElementById('notAttendBtn');

const musicToggle = document.getElementById('musicToggle');
const music = new Audio('audio2.mpeg');
music.loop = true;

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let autoSlide = null;
let opened = false;
let touchStartX = 0;
let touchEndX = 0;

function buildCarousel() {
  if (!carouselTrack || !carouselDots) return;

  carouselTrack.innerHTML = '';
  carouselDots.innerHTML = '';

  imageList.forEach((src, index) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';

    const img = document.createElement('img');
    img.src = src;
    img.alt = `Wedding memory ${index + 1}`;
    img.loading = index < 2 ? 'eager' : 'lazy';

    slide.appendChild(img);
    carouselTrack.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.type = 'button';
    dot.addEventListener('click', () => {
      currentIndex = index;
      updateCarousel();
      restartAutoSlide();
    });

    carouselDots.appendChild(dot);
  });

  updateCarousel();
}

function updateCarousel() {
  if (!carouselTrack) return;

  carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

  const dots = carouselDots.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });

  const nextBackground = currentIndex === 0 ? 'orchid1.jpeg' : imageList[currentIndex];

  if (slideBg) {
    slideBg.style.backgroundImage = `url('${nextBackground}')`;
    slideBg.style.transform = currentIndex % 2 === 0 ? 'scale(1.08)' : 'scale(1.14)';
  }
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % imageList.length;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + imageList.length) % imageList.length;
  updateCarousel();
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlide = setInterval(nextSlide, 4500);
}

function stopAutoSlide() {
  if (autoSlide) {
    clearInterval(autoSlide);
    autoSlide = null;
  }
}

function restartAutoSlide() {
  startAutoSlide();
}

function playMusic() {
  music.play().then(() => {
    if (musicToggle) {
      musicToggle.classList.add('playing');
      musicToggle.textContent = '❚❚';
    }
  }).catch(() => {});
}

function pauseMusic() {
  music.pause();

  if (musicToggle) {
    musicToggle.classList.remove('playing');
    musicToggle.textContent = '♪';
  }
}

function toggleMusic(event) {
  if (event) event.stopPropagation();

  if (music.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
}

function openInvitation(event) {
  if (event) event.stopPropagation();
  if (opened) return;

  opened = true;

  if (envelope) envelope.classList.add('open');
  if (envelopeSeal) envelopeSeal.style.opacity = '0';

  playMusic();

  setTimeout(() => {
    if (intro) intro.style.display = 'none';
    if (main) main.classList.remove('hidden');

    const revealItems = main ? main.querySelectorAll('.reveal') : [];
    revealItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('visible');
      }, index * 120);
    });
  }, 800);
}

function setupRSVP() {
  if (attendBtn) {
    attendBtn.href =
      'https://wa.me/94707110529?text=' +
      encodeURIComponent('I will attend Prabodha and Kalani wedding.');
  }

  if (notAttendBtn) {
    notAttendBtn.href =
      'https://wa.me/94707110529?text=' +
      encodeURIComponent('I will not attend Prabodha and Kalani wedding.');
  }
}

function updateCountdown() {
  const weddingDate = new Date('July 16, 2026 09:00:00').getTime();
  const now = new Date().getTime();
  const diff = weddingDate - now;

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (diff <= 0) {
    daysEl.textContent = '0';
    hoursEl.textContent = '0';
    minutesEl.textContent = '0';
    secondsEl.textContent = '0';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

function setupTouchSwipe() {
  if (!carouselTrack) return;

  carouselTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  carouselTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < 40) return;

    if (swipeDistance < 0) {
      nextSlide();
    } else {
      prevSlide();
    }

    restartAutoSlide();
  }, { passive: true });
}

if (openBtn) openBtn.addEventListener('click', openInvitation);
if (envelope) envelope.addEventListener('click', openInvitation);
if (musicToggle) musicToggle.addEventListener('click', toggleMusic);

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    restartAutoSlide();
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    prevSlide();
    restartAutoSlide();
  });
}

buildCarousel();
setupRSVP();
setupTouchSwipe();
updateCountdown();
setInterval(updateCountdown, 1000);
startAutoSlide();