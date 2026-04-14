/* LOADER HIDE */
window.addEventListener("load", ()=>{
  document.getElementById("loader").style.display="none";
  document.body.style.overflow="auto";
});
/* PARTICLES JS */
// particlesJS("particles-js", {
//   particles: {
//     number: { value: 70 },
//     color: { value: "#ff1a1a" },
//     shape: { type: "circle" },
//     opacity: { value: 0.5 },
//     size: { value: 3 },
//     move: { speed: 1 }
//   },
//    line_linked: {
//     enable: true,
//     distance: 150,
//     color: "#000000",   // black lines
//     opacity: 0.5,
//     width: 1
//   },
//   interactivity: {
//     events: {
//       onhover: { enable: true, mode: "repulse" }
//     }
//   }
// });
/* Scroll Progress */
window.addEventListener("scroll", () => {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  document.getElementById("progress").style.width = scrolled + "%";
});

/* Skill bar animation */
window.onload = () => {
  document.querySelectorAll(".skill-fill").forEach(bar => {
    bar.style.width = bar.getAttribute("data-width");
  });
};

/* RESUME LOADING */
const resumeURL = "K_Sriyuth_Resume.pdf";


/* NAV ACTIVE ON SCROLL */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

let scrollY = window.pageYOffset;

sections.forEach(section => {

const sectionHeight = section.offsetHeight;
const sectionTop = section.offsetTop - 150;
const sectionId = section.getAttribute("id");

if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){

navLinks.forEach(link=>{
link.classList.remove("active");

document
.querySelector('.nav-link[href*=' + sectionId + ']')
.classList.add("active");

});

}

});

});
// 
/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){
  reveals.forEach(el=>{
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if(elementTop < windowHeight - revealPoint){
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* TYPING EFFECT */

const roles = [
  "Web Developer",
  "Front-End Engineer",
  "Back-End Developer",
  "AI-Integrated Coding Workflow",
  "UI Designer",
  "UX Designer",
  "Prompt Engineering",
  "JavaScript Developer", 
  "AI-Assisted Problem Solving"
];

let roleIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;
const speed = 100;

function typeEffect(){
  const currentRole = roles[roleIndex];

  if(!isDeleting){
    currentText = currentRole.substring(0, charIndex++);
  }else{
    currentText = currentRole.substring(0, charIndex--);
  }

  document.getElementById("typed-text").textContent = currentText;

  if(!isDeleting && charIndex === currentRole.length){
    setTimeout(()=> isDeleting = true, 1200);
  }
  else if(isDeleting && charIndex === 0){
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  setTimeout(typeEffect, isDeleting ? 60 : speed);
}

typeEffect();
// THEME TOGGLE

/* DARK LIGHT MODE */

const toggleBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "light"){
  document.body.classList.add("light");
  toggleBtn.textContent = "☀️";
  
  // Initial load GitHub Cards
  const ghStats = document.getElementById("github-stats-img");
  const ghLangs = document.getElementById("github-langs-img");
  if(ghStats) ghStats.src = `https://github-readme-stats-eight-theta.vercel.app/api?username=lucky4-git1&show_icons=true&theme=default&bg_color=00000000&hide_border=true`;
  if(ghLangs) ghLangs.src = `https://github-readme-stats-eight-theta.vercel.app/api/top-langs/?username=lucky4-git1&layout=compact&theme=default&bg_color=00000000&hide_border=true`;
}

toggleBtn.addEventListener("click", ()=>{
  document.body.classList.toggle("light");
  
  const isLight = document.body.classList.contains("light");
  const ghTheme = isLight ? "default" : "dark";

  // Update GitHub Cards
  const ghStats = document.getElementById("github-stats-img");
  const ghLangs = document.getElementById("github-langs-img");
  if(ghStats) ghStats.src = `https://github-readme-stats-eight-theta.vercel.app/api?username=lucky4-git1&show_icons=true&theme=${ghTheme}&bg_color=00000000&hide_border=true`;
  if(ghLangs) ghLangs.src = `https://github-readme-stats-eight-theta.vercel.app/api/top-langs/?username=lucky4-git1&layout=compact&theme=${ghTheme}&bg_color=00000000&hide_border=true`;

  if(isLight){
    localStorage.setItem("theme","light");
    toggleBtn.textContent = "☀️";
  }else{
    localStorage.setItem("theme","dark");
    toggleBtn.textContent = "🌙";
  }
});
// 
// Initial particles
if(document.body.classList.contains("light")){
  loadParticles("#ff1a1a", "#000000");   // red dots, black lines
}else{
  loadParticles("#ff1a1a", "#ffffff");   // red dots, red lines
}


// Update on toggle
toggleBtn.addEventListener("click", ()=>{
  setTimeout(()=>{
    if(document.body.classList.contains("light")){
      loadParticles("#ff1a1a", "#000000");
    }else{
      loadParticles("#ff1a1a", "#ffffff");
    }
  },100);
});


// 
/* PROJECT MODAL LOGIC */

const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTech = document.getElementById("modalTech");
const modalLive = document.getElementById("modalLive");
const modalGit = document.getElementById("modalGit");
const closeModal = document.getElementById("closeModal");
let currentIndex = 0;
let images = [];
let autoSlideInterval;

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    if (images.length > 1) {
      currentIndex = (currentIndex + 1) % images.length;
      modalImg.src = images[currentIndex];
    }
  }, 3000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

document.querySelectorAll(".project-card").forEach(card=>{
  card.addEventListener("click", ()=>{
    images = card.dataset.images ? card.dataset.images.split(',').map(img => img.trim()) : [card.dataset.image];
    currentIndex = 0;
    modalImg.src = images[currentIndex];
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalTech.textContent = card.dataset.tech;
    modalLive.href = card.dataset.live;
    modalGit.href = card.dataset.github;

    modal.classList.add("active");
    startAutoSlide();
  });
});
//

/* FUNCTION TO LOAD PARTICLES WITH COLOR */
function loadParticles(dotColor, lineColor){

  particlesJS("particles-js", {
    particles: {
      number: { value: 70 },
      color: { value: dotColor },   // dots
      shape: { type: "circle" },
      opacity: { value: 0.6 },
      size: { value: 3 },
      move: { speed: 1 },

      line_linked: {
        enable: true,
        distance: 150,
        color: lineColor,          // lines
        opacity: 0.5,
        width: 1
      }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: "repulse" }
      }
    }
  });

}
// 

document.querySelector(".slider-btn.next").addEventListener("click", () => {
  if (images.length > 0) {
    stopAutoSlide();
    currentIndex = (currentIndex + 1) % images.length;
    modalImg.src = images[currentIndex];
    startAutoSlide();
  }
});

document.querySelector(".slider-btn.prev").addEventListener("click", () => {
  if (images.length > 0) {
    stopAutoSlide();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    modalImg.src = images[currentIndex];
    startAutoSlide();
  }
});

closeModal.addEventListener("click", ()=>{
  stopAutoSlide();
  modal.classList.remove("active");
});

modal.addEventListener("click",(e)=>{
  if(e.target === modal){
    stopAutoSlide();
    modal.classList.remove("active");
  }
});

/* PROJECT FILTER */

const filterBtns = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

filterBtns.forEach(btn => {

btn.addEventListener("click", () => {

filterBtns.forEach(b => b.classList.remove("active"));
btn.classList.add("active");

const filter = btn.dataset.filter;

projects.forEach(project => {

if(filter === "all" || project.dataset.category === filter){
project.style.display = "";
}
else{
project.style.display = "none";
}

});

});

});

const glow = document.createElement("div");
glow.className = "cursor-glow";
document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{
glow.style.left = e.clientX + "px";
glow.style.top = e.clientY + "px";
});
// 

/* FEATURED CAROUSEL */

/* FEATURED CAROUSEL - PREMIUM */

const carouselImages = document.querySelectorAll('.carousel-img');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const carousel = document.querySelector('.featured-carousel');

let carouselIndex = 0;
let autoCarouselInterval;

function showImage(index) {
  carouselImages.forEach(img => img.classList.remove('active'));
  carouselImages[index].classList.add('active');
}

function nextImage() {
  carouselIndex = (carouselIndex + 1) % carouselImages.length;
  showImage(carouselIndex);
  resetAutoCarousel();
}

function prevImage() {
  carouselIndex = (carouselIndex - 1 + carouselImages.length) % carouselImages.length;
  showImage(carouselIndex);
  resetAutoCarousel();
}

function startAutoCarousel() {
  autoCarouselInterval = setInterval(nextImage, 4000);
}

function resetAutoCarousel() {
  clearInterval(autoCarouselInterval);
  startAutoCarousel();
}

prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

// Pause auto-slide on hover
carousel.addEventListener('mouseenter', () => {
  clearInterval(autoCarouselInterval);
});

// Resume auto-slide on mouse leave
carousel.addEventListener('mouseleave', () => {
  startAutoCarousel();
});

// SWIPE SUPPORT (Mobile)
let touchStartX = 0;
let touchEndX = 0;

carousel.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  clearInterval(autoCarouselInterval);
}, false);

carousel.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].clientX;
  handleSwipe();
  startAutoCarousel();
}, false);

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swiped left - next image
      nextImage();
    } else {
      // Swiped right - previous image
      prevImage();
    }
  }
}

// Start auto-carousel on page load
startAutoCarousel();

/* =========================================
   FULLSCREEN CINEMATIC HERO
   Phase 1: Scroll drives video via playbackRate
            (no seeking = no decoder lag)
   Phase 2: After 85% scroll → autoplay loop
========================================= */
const heroVideo = document.getElementById("hero-video");
const heroSection = document.getElementById("hero");

if (heroVideo && heroSection) {
  heroVideo.loop = false;
  heroVideo.muted = true;
  heroVideo.playsInline = true;

  let isVideoReady = false;
  let videoDuration = 0;
  let isAutoplaying = false;

  heroVideo.addEventListener('loadedmetadata', () => {
    isVideoReady = true;
    if (isFinite(heroVideo.duration) && heroVideo.duration > 0) {
      videoDuration = heroVideo.duration;
    }
  });
  if (heroVideo.readyState >= 1) {
    isVideoReady = true;
    if (isFinite(heroVideo.duration) && heroVideo.duration > 0) {
      videoDuration = heroVideo.duration;
    }
  }

  // --- Scroll State ---
  let targetScrollY = window.scrollY;
  let prevScrollY = window.scrollY;
  let scrollVelocity = 0;
  let smoothedProgress = 0;

  let heroTop = heroSection.offsetTop;
  let scrollDistance = Math.max(1, heroSection.offsetHeight - window.innerHeight);

  window.addEventListener('resize', () => {
    heroTop = heroSection.offsetTop;
    scrollDistance = Math.max(1, heroSection.offsetHeight - window.innerHeight);
  });

  window.addEventListener("scroll", () => {
    targetScrollY = window.scrollY;
  }, { passive: true });

  // Start video paused at frame 0
  heroVideo.currentTime = 0;
  heroVideo.pause();

  const renderLoop = () => {
    if (scrollDistance > 0 && isVideoReady && videoDuration > 0) {

      // Calculate scroll velocity (pixels per frame)
      scrollVelocity = targetScrollY - prevScrollY;
      prevScrollY = targetScrollY;

      // Raw scroll progress within hero
      let targetProgress = (targetScrollY - heroTop) / scrollDistance;
      targetProgress = Math.max(0, Math.min(targetProgress, 1));

      // LERP for smooth tracking
      smoothedProgress += (targetProgress - smoothedProgress) * 0.15;

      // --- Phase 1: Scrolltelling ---
      if (smoothedProgress <= 0.85) {
        if (isAutoplaying) {
          isAutoplaying = false;
          heroVideo.loop = false;
          heroVideo.pause();
        }

        const isScrollingDown = scrollVelocity > 0.5;
        const isScrollingUp = scrollVelocity < -0.5;

        if (isScrollingDown) {
          // Scrolling down → play forward at speed proportional to scroll velocity
          // Clamp playbackRate between 0.5 and 3.0
          const speed = Math.min(3.0, Math.max(0.5, Math.abs(scrollVelocity) / 8));
          heroVideo.playbackRate = speed;
          if (heroVideo.paused) heroVideo.play().catch(() => {});
        } else if (isScrollingUp) {
          // Scrolling up → need to rewind, use gentle seek
          const targetTime = smoothedProgress * videoDuration;
          if (heroVideo.currentTime - targetTime > 0.15) {
            heroVideo.pause();
            heroVideo.currentTime = Math.max(0, targetTime);
          }
        } else {
          // Not scrolling → pause
          if (!heroVideo.paused) heroVideo.pause();
        }

        // Safety: if video gets ahead of scroll, gently correct
        const expectedTime = smoothedProgress * videoDuration;
        if (heroVideo.currentTime > expectedTime + 0.5) {
          heroVideo.playbackRate = 0.25; // slow down to let scroll catch up
        }

        document.body.classList.remove('show-ui');
      }
      // --- Phase 2: Autoplay ---
      else {
        if (!isAutoplaying) {
          isAutoplaying = true;
          heroVideo.playbackRate = 1.0;
          heroVideo.loop = true;
          heroVideo.play().catch(() => {});
        }
        document.body.classList.add('show-ui');
      }
    }

    window.requestAnimationFrame(renderLoop);
  };

  window.requestAnimationFrame(renderLoop);
}

/* =========================================
   INTERACTIVE SKILL CARDS
   - 3D mouse-tracking tilt
   - Animated percentage counter
   - Scroll-triggered ring animation
   - Glow follows cursor
========================================= */
(function () {
  const skillCards = document.querySelectorAll('.skill-card');
  if (!skillCards.length) return;

  // ── 3D Tilt + Glow Follow ──
  skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;

      // Move the glow to follow cursor
      const pctX = ((x / rect.width) * 100).toFixed(1);
      const pctY = ((y / rect.height) * 100).toFixed(1);
      card.style.setProperty('--mx', pctX + '%');
      card.style.setProperty('--my', pctY + '%');
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale3d(1,1,1)';
    });
  });

  // ── Scroll-triggered ring animation + counter ──
  let skillsAnimated = false;

  function animateSkills() {
    if (skillsAnimated) return;

    const section = document.getElementById('skills');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
      skillsAnimated = true;

      // Animate rings
      document.querySelectorAll('.ring-fill').forEach(ring => {
        ring.classList.add('animated');
      });

      // Animate percentage counters
      document.querySelectorAll('.skill-card').forEach(card => {
        const target = parseInt(card.dataset.skill, 10);
        const percentEl = card.querySelector('.skill-percent');
        if (!percentEl) return;

        let current = 0;
        const duration = 1800;
        const stepTime = duration / target;

        const counter = setInterval(() => {
          current++;
          percentEl.textContent = current + '%';
          if (current >= target) clearInterval(counter);
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', animateSkills, { passive: true });
  animateSkills(); // Check on load
})();

/* =========================================
   SCROLL-TRIGGERED TIMELINE HIGHLIGHT
========================================= */
(function() {
  const timelineItems = document.querySelectorAll('.timeline-item-premium');
  if (!timelineItems.length) return;

  // Uses IntersectionObserver to detect when items enter the middle part of the screen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active-timeline');
      } else {
        entry.target.classList.remove('active-timeline');
      }
    });
  }, {
    root: null,
    threshold: 0.6,
    rootMargin: "-15% 0px -15% 0px"
  });

  timelineItems.forEach(item => observer.observe(item));
})();
