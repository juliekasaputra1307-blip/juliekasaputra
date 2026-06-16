// Typing animation with improved performance
const text = [
"Mahasiswa Sistem Komputer",
"Teknik Listrik",
"Fast Learner",
"Problem Solver",
"Team Player"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;
let typeSpeed = 80;

function type() {
  current = text[i];
  const typingElement = document.getElementById("typing");
  
  if (!typingElement) return;

  typingElement.textContent = current.substring(0, j);

  if (!isDeleting) {
    j++;

    if (j > current.length) {
      isDeleting = true;
      typeSpeed = 1000;
    }
  } else {
    j--;

    if (j === 0) {
      isDeleting = false;
      i++;

      if (i === text.length) {
        i = 0;
      }
      typeSpeed = 80;
    } else {
      typeSpeed = 50;
    }
  }

  setTimeout(type, isDeleting ? 50 : typeSpeed);
}

type();

// Dark mode toggle with smooth transition
const darkModeButton = document.getElementById("darkMode");
const darkModeIcon = darkModeButton.querySelector("i");

function syncThemeIcon() {
  const isDark = document.body.classList.contains("dark");
  darkModeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

darkModeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  syncThemeIcon();
});

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}
syncThemeIcon();

// Enhanced cursor with smooth tracking
const cursor = document.querySelector(".cursor");

if (cursor && window.matchMedia("(pointer: fine)").matches) {
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    
    // Smooth cursor following with lerp
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
  });

  // Interactive cursor for hoverable elements
  document.querySelectorAll("a, button, .card, .box, .stat-card, .highlight-card").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });
    element.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });
  });
}

// Scroll reveal effect for sections
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      
      // Stagger children animation
      if (entry.target.classList.contains('highlight-grid') || 
          entry.target.classList.contains('timeline') ||
          entry.target.classList.contains('contact')) {
        const children = entry.target.children;
        Array.from(children).forEach((child, index) => {
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.animation = 'fadeUp .6s ease forwards';
          }, index * 100);
        });
      }
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Smooth scroll offset for sticky nav
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = target.offsetTop - 80;
        window.scrollTo({
          top: offset,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Add hover ripple effect to buttons
const buttons = document.querySelectorAll('button, .btn, .btn2, .banner-btn');
buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Animate skill bars on scroll
const skillBars = document.querySelectorAll('.bar span');
const skillSection = document.getElementById('skills');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.animation = `fillBar 1.5s ease forwards`;
        bar.style.setProperty('--width', width);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (skillSection) {
  skillObserver.observe(skillSection);
}