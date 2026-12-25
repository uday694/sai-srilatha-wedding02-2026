// 1. Pleated Curtain Opening + Handwriting Names Animation
const curtainOverlay = document.getElementById('curtain-overlay');
const openBtn = document.getElementById('open-btn');

function typeWrite(element, text, speed, callback) {
  element.textContent = '';
  element.classList.add('writing-cursor');
  let i = 0;
  function step() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(step, speed);
    } else {
      element.classList.remove('writing-cursor');
      if (callback) callback();
    }
  }
  step();
}

function startHeroWriting() {
  document.querySelectorAll('.fade-in-hero').forEach(el => el.classList.add('show'));
  const groomEl = document.getElementById('groom-write');
  const ampEl = document.getElementById('amp-write');
  const brideEl = document.getElementById('bride-write');

  typeWrite(groomEl, 'CA. Sai Markandeya Reddy', 95, () => {
    ampEl.classList.add('show');
    setTimeout(() => {
      typeWrite(brideEl, 'Srilatha', 120, () => {
        document.querySelectorAll('.fade-in-hero-late').forEach(el => el.classList.add('show'));
      });
    }, 300);
  });
}

openBtn.addEventListener('click', () => {
  curtainOverlay.classList.add('open');
  if (typeof tryPlayMusic === 'function') tryPlayMusic();
  // Start handwriting animation as the curtain parts
  setTimeout(startHeroWriting, 950);
  setTimeout(() => {
    curtainOverlay.classList.add('done');
  }, 1650);
});

// 2. Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal-on-scroll');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach((el) => revealObserver.observe(el));

// 3. Floating Lanterns
const lanternContainer = document.getElementById('lantern-container');
for (let i = 0; i < 16; i++) {
  const l = document.createElement('div');
  l.className = 'lantern';
  l.style.left = Math.random() * 100 + 'vw';
  l.style.animationDuration = 10 + Math.random() * 12 + 's';
  l.style.animationDelay = Math.random() * 10 + 's';
  l.style.transform = `scale(${0.6 + Math.random() * 0.7})`;
  lanternContainer.appendChild(l);
}

// 4. Scratch Card (HTML5 Canvas)
const canvas = document.getElementById('scratch-canvas');
const ctx = canvas.getContext('2d');
let isDrawing = false;

function initScratchCard() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#D4AF37');
  grad.addColorStop(0.5, '#F3DF9B');
  grad.addColorStop(1, '#B8860B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#5C4315';
  ctx.font = '600 14px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Scratch to Reveal Our Wedding Date', canvas.width / 2, canvas.height / 2 + 5);
  ctx.globalCompositeOperation = 'destination-out';
}

function scratch(e) {
  if (!isDrawing) return;
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.fill();
}

canvas.addEventListener('mousedown', () => (isDrawing = true));
canvas.addEventListener('mouseup', () => (isDrawing = false));
canvas.addEventListener('mouseleave', () => (isDrawing = false));
canvas.addEventListener('mousemove', scratch);

canvas.addEventListener('touchstart', () => (isDrawing = true), { passive: false });
canvas.addEventListener('touchend', () => (isDrawing = false));
canvas.addEventListener('touchmove', scratch, { passive: false });

window.addEventListener('load', initScratchCard);

// 5. Countdown Timer (Target: Jan 2, 2027 07:17 PM IST)
const targetDate = new Date('2027-01-02T19:17:00+05:30').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, targetDate - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// 6. Lightbox Gallery (Engagement photos inside assets/engagement/)
const photoItems = [
  'assets/engagement/engagement-1.jpg',
  'assets/engagement/engagement-2.jpg',
  'assets/engagement/engagement-3.jpg',
  'assets/engagement/engagement-4.jpg',
  'assets/engagement/engagement-5.jpg',
  'assets/engagement/engagement-6.jpg',
  'assets/engagement/engagement-7.jpg',
  'assets/engagement/engagement-8.jpg',
  'assets/engagement/engagement-9.jpg',
  'assets/engagement/engagement-10.jpg',
  'assets/engagement/engagement-11.jpg',
  'assets/engagement/engagement-12.jpg',
  'assets/engagement/engagement-13.jpg',
  'assets/engagement/engagement-14.jpg',
  'assets/engagement/engagement-15.jpg',
  'assets/engagement/engagement-16.jpg',
  'assets/engagement/engagement-17.jpg',
  'assets/engagement/engagement-18.jpg',
];
const videoItems = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with your YouTube Shorts embed URLs
];

let lbType = 'photo';
let lbIndex = 0;

function openLightbox(type, index) {
  lbType = type;
  lbIndex = index;
  document.getElementById('lightbox').classList.remove('hidden');
  renderSlide();
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.getElementById('lb-content').innerHTML = '';
}

function changeSlide(step) {
  const list = lbType === 'photo' ? photoItems : videoItems;
  lbIndex = (lbIndex + step + list.length) % list.length;
  renderSlide();
}

function renderSlide() {
  const list = lbType === 'photo' ? photoItems : videoItems;
  const content = document.getElementById('lb-content');
  if (lbType === 'photo') {
    content.innerHTML = `<img src="${list[lbIndex]}" onerror="this.src='https://placehold.co/600x700/F5EFE6/6E2C3B?text=Put+engagement-${lbIndex + 1}.jpg+in+assets/engagement'" alt="Engagement Photo ${lbIndex + 1}" />`;
  } else {
    content.innerHTML = `<iframe src="${list[lbIndex]}" allowfullscreen></iframe>`;
  }
  document.getElementById('lb-counter').textContent = `${lbType.toUpperCase()} ${lbIndex + 1} / ${list.length}`;
}

// 7. Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3200);
}

// 8. Background Music Control
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');

function setMusicUI(isPlaying) {
  if (isPlaying) {
    musicToggle.classList.add('playing');
    musicIcon.textContent = '♫';
  } else {
    musicToggle.classList.remove('playing');
    musicIcon.textContent = '♪';
  }
}

function tryPlayMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.7;
  bgMusic.play().then(() => {
    setMusicUI(true);
  }).catch(() => {
    setMusicUI(false);
  });
}

if (musicToggle) {
  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
      tryPlayMusic();
    } else {
      bgMusic.pause();
      setMusicUI(false);
    }
  });
}
