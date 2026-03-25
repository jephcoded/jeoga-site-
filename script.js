window.addEventListener("load", function () {
  const pageLoader = document.getElementById("pageLoader");
  if (pageLoader) {
    setTimeout(function () {
      pageLoader.classList.add("hidden");
    }, 800);
  }
});
setTimeout(function () {
  const pageLoader = document.getElementById("pageLoader");
  if (pageLoader && !pageLoader.classList.contains("hidden")) {
    pageLoader.classList.add("hidden");
  }
}, 2000);
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("calculatorModal");
  const openBtn = document.getElementById("openCalculatorModal");
  const closeBtn = document.getElementById("closeCalculatorModal");
  const modalOverlay = document.querySelector(".calculator-modal-overlay");
  if (openBtn) {
    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  }
  function closeModal() {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  if (modalOverlay) {
    modalOverlay.addEventListener("click", closeModal);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeModal();
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".indicator");
  let currentSlide = 0;
  let slideInterval;
  if (slides.length === 0) {
    console.error("No slides found!");
    return;
  }
  console.log("Slideshow initialized with " + slides.length + " slides");
  function showSlide(index) {
    slides.forEach((slide) => {
      slide.classList.remove("active");
    });
    indicators.forEach((indicator) => {
      indicator.classList.remove("active");
    });
    slides[index].classList.add("active");
    if (indicators[index]) {
      indicators[index].classList.add("active");
    }
  }
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
    console.log("Moved to slide " + (currentSlide + 1));
  }
  function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => goToSlide(index));
  });
  slideInterval = setInterval(nextSlide, 5000);
  const slideshowContainer = document.querySelector(".slideshow-container");
  if (slideshowContainer) {
    slideshowContainer.addEventListener("mouseenter", () => {
      clearInterval(slideInterval);
    });
    slideshowContainer.addEventListener("mouseleave", () => {
      slideInterval = setInterval(nextSlide, 5000);
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  // Micro-interaction: Card entrance animation
  const cardSelector = ".service-card,.feature-card,.plan-card,.faq-item,.testimonial-card,.driver-card,.calc-feature,.about-card,.support-card,.safety-card,.policy-content,.story-stat,.contact-card,.mega-action-card";
  const cards = document.querySelectorAll(cardSelector);
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  cards.forEach((card, i) => {
    card.style.setProperty('--card-delay', `${i * 0.07}s`);
    cardObserver.observe(card);
  });
});
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  const heroElements = document.querySelectorAll(".slide-phone");
  heroElements.forEach((el) => {
    if (el) {
      const speed = 0.08;
      el.style.setProperty("--slide-parallax", `${scrolled * speed}px`);
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const phoneStacks = document.querySelectorAll(".hero-phone-stack");
  phoneStacks.forEach((stack) => {
    const frame = stack.querySelector(".phone-frame-hero");
    if (!frame) return;
    stack.style.setProperty("--phone-rotate-x", "0deg");
    stack.style.setProperty("--phone-rotate-y", "0deg");
    stack.style.setProperty("--phone-glow-x", "50%");
    stack.style.setProperty("--phone-glow-y", "50%");
    stack.addEventListener("mousemove", function (event) {
      const rect = stack.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 14;
      const rotateX = (0.5 - y) * 12;
      stack.style.setProperty("--phone-rotate-x", `${rotateX}deg`);
      stack.style.setProperty("--phone-rotate-y", `${rotateY}deg`);
      stack.style.setProperty("--phone-glow-x", `${x * 100}%`);
      stack.style.setProperty("--phone-glow-y", `${y * 100}%`);
      stack.classList.add("is-tilting");
    });
    stack.addEventListener("mouseleave", function () {
      stack.style.setProperty("--phone-rotate-x", "0deg");
      stack.style.setProperty("--phone-rotate-y", "0deg");
      stack.style.setProperty("--phone-glow-x", "50%");
      stack.style.setProperty("--phone-glow-y", "50%");
      stack.classList.remove("is-tilting");
    });
  });
});
document.addEventListener("click", function (e) {
  const button = e.target.closest("button,.btn,a.btn-primary,a.btn-secondary");
  if (button && !button.querySelector(".ripple-effect")) {
    const ripple = document.createElement("span");
    ripple.classList.add("ripple-effect");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.cssText = ` width:${size}px;height:${size}px;left:${x}px;top:${y}px;position:absolute;border-radius:50%;background:rgba(255,255,255,0.5);pointer-events:none;animation:rippleAnimation 0.6s ease-out;`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }
});
const style = document.createElement("style");
style.textContent = ` @keyframes rippleAnimation{from{transform:scale(0);opacity:1}to{transform:scale(2);opacity:0}}button,.btn,a.btn-primary,a.btn-secondary{position:relative;overflow:hidden}`;
document.head.appendChild(style);
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value.toLocaleString();
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        const target = entry.target;
        const endValue =
          parseInt(target.dataset.count) ||
          parseInt(target.textContent.replace(/[^0-9]/g, ""));
        animateValue(target, 0, endValue, 2000);
        target.dataset.animated = "true";
      }
    });
  },
  { threshold: 0.5 },
);
document.querySelectorAll(".stat-number,.count-up").forEach((el) => {
  statObserver.observe(el);
});
const toggleStoreBtn = document.getElementById("toggleStoreButtons");
if (toggleStoreBtn) {
  toggleStoreBtn.addEventListener("click", function () {
    const storeButtons = document.getElementById("heroStoreButtons");
    if (storeButtons) {
      if (
        storeButtons.style.display === "none" ||
        !storeButtons.classList.contains("show")
      ) {
        storeButtons.style.display = "flex";
        storeButtons.classList.add("show");
        toggleStoreBtn.innerHTML =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>Hide Options';
      } else {
        storeButtons.style.display = "none";
        storeButtons.classList.remove("show");
        toggleStoreBtn.innerHTML =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M17,3H7A2,2 0 0,0 5,5V21L12,18L19,21V5C19,3.89 18.1,3 17,3Z"/></svg>Get the App';
      }
    }
  });
}
window.addEventListener("scroll", function () {
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    const winScroll =
      document.documentElement.scrollTop || document.body.scrollTop;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";
  }
});
window.addEventListener("scroll", function () {
  const heroSection = document.querySelector(".hero-section");
  if (heroSection) {
    const scrolled = window.pageYOffset;
    const parallaxElements = heroSection.querySelectorAll(
      ".hero-content,.hero-images",
    );
    parallaxElements.forEach((el, index) => {
      const speed = index === 0 ? 0.3 : 0.5;
      el.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }
});
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent =
        target.toLocaleString() + (element.dataset.suffix || "");
      clearInterval(timer);
    } else {
      element.textContent =
        Math.floor(start).toLocaleString() + (element.dataset.suffix || "");
    }
  }, 16);
}
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
        entry.target.classList.add("counted");
        const statNumbers = entry.target.querySelectorAll(".stat-number");
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.dataset.count);
          animateCounter(stat, target);
        });
      }
    });
  },
  { threshold: 0.3 },
);
document.addEventListener("DOMContentLoaded", () => {
  const statsSection = document.querySelector(".stats-section");
  if (statsSection) {
    statsObserver.observe(statsSection);
  }
});
function createRipple(event) {
  const button = event.currentTarget;
  const ripple = document.createElement("span");
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = x + "px";
  ripple.style.top = y + "px";
  ripple.classList.add("ripple");
  button.appendChild(ripple);
  setTimeout(() => {
    ripple.remove();
  }, 600);
}
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(
    "button,.btn-primary,.btn-secondary,.btn-hero-download,.service-card,.driver-app-btn,.btn-primary-large",
  );
  buttons.forEach((button) => {
    button.style.position = "relative";
    button.style.overflow = "hidden";
    button.addEventListener("click", createRipple);
  });
});
function initMagneticButtons() {
  const buttons = document.querySelectorAll(
    ".btn-primary,.btn-secondary,.btn-hero-download,.floating-app-btn,.btn-primary-large",
  );
  buttons.forEach((button) => {
    button.addEventListener("mousemove", (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.2}px,${y * 0.2}px)`;
    });
    button.addEventListener("mouseleave", () => {
      button.style.transform = "translate(0,0)";
    });
  });
}
function initStaggerAnimation() {
  const cards = document.querySelectorAll(".service-card,.feature-item,.step");
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
}
document.addEventListener("DOMContentLoaded", function () {
  initMagneticButtons();
  initStaggerAnimation();
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const fullscreenMenu = document.getElementById("fullscreenMenu");
  if (menuBtn) {
    menuBtn.addEventListener("click", function (e) {
      e.preventDefault();
      console.log("Menu button clicked");
      if (fullscreenMenu) {
        fullscreenMenu.classList.add("active");
        document.body.style.overflow = "hidden";
        console.log("Menu should be visible now");
      } else {
        console.log("fullscreenMenu not found");
      }
    });
  } else {
    console.log("menuBtn not found");
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      console.log("Close button clicked");
      if (fullscreenMenu) {
        fullscreenMenu.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  } else {
    console.log("closeBtn not found");
  }
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (fullscreenMenu && fullscreenMenu.classList.contains("active")) {
          fullscreenMenu.classList.remove("active");
          document.body.style.overflow = "";
        }
      }
    });
  });
  const appModal = document.getElementById("appModal");
  const modalClose = document.getElementById("modalClose");
  const floatingAppBtn = document.getElementById("floatingAppBtn");
  const navAppBtn = document.getElementById("navAppBtn");
  const menuAppBtn = document.getElementById("menuAppBtn");
  const heroDownloadBtn = document.querySelector(".btn-hero-download");
  function openAppModal() {
    if (appModal) {
      appModal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  }
  function closeAppModal() {
    if (appModal) {
      appModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }
  if (floatingAppBtn) {
    floatingAppBtn.addEventListener("click", openAppModal);
  }
  if (navAppBtn) {
    navAppBtn.addEventListener("click", openAppModal);
  }
  if (menuAppBtn) {
    menuAppBtn.addEventListener("click", () => {
      openAppModal();
      if (fullscreenMenu) {
        fullscreenMenu.classList.remove("active");
      }
      document.body.style.overflow = "hidden";
    });
  }
  if (heroDownloadBtn) {
    heroDownloadBtn.addEventListener("click", openAppModal);
  }
  if (modalClose) {
    modalClose.addEventListener("click", closeAppModal);
  }
  if (appModal) {
    appModal.addEventListener("click", (e) => {
      if (
        e.target === appModal ||
        e.target.classList.contains("app-modal-overlay")
      ) {
        closeAppModal();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      appModal &&
      appModal.classList.contains("active")
    ) {
      closeAppModal();
    }
  });
  const navbar = document.querySelector(".navbar");
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    if (navbar) {
      if (currentScroll > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
    lastScroll = currentScroll;
  });
  const whatsappBtn = document.getElementById("whatsappBtn");
  let hasScrolled = false;
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 400 && !hasScrolled) {
      if (floatingAppBtn) floatingAppBtn.classList.add("show");
      if (whatsappBtn) whatsappBtn.classList.add("show");
      hasScrolled = true;
    } else if (window.pageYOffset <= 400 && hasScrolled) {
      if (floatingAppBtn) floatingAppBtn.classList.remove("show");
      if (whatsappBtn) whatsappBtn.classList.remove("show");
      hasScrolled = false;
    }
  });
  const observerOptions = { threshold: 0.15, rootMargin: "0px 0px-80px 0px" };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  const animateElements = [
    { selector: ".service-card", direction: "up" },
    { selector: ".step", direction: "up" },
    { selector: ".feature-item", direction: "left" },
    { selector: ".feature-img", direction: "right" },
    { selector: ".driver-showcase", direction: "right" },
    { selector: ".about-card", direction: "up" },
    { selector: ".story-stat", direction: "up" },
    { selector: ".support-card", direction: "up" },
    { selector: ".contact-card", direction: "up" },
    { selector: ".safety-card", direction: "up" },
    { selector: ".policy-content", direction: "up" },
    { selector: ".mega-action-card", direction: "right" },
    { selector: "section h2", direction: "up" },
    { selector: ".city-rides-text", direction: "left" },
    { selector: ".city-rides-img", direction: "right" },
  ];
  animateElements.forEach(({ selector, direction }) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add("animate-element", `animate-${direction}`);
      el.style.animationDelay = `${index * 0.1}s`;
      observer.observe(el);
    });
  });
  console.log("Jeloga-Your Journey...OUR DRIVE 🚗");
  const serviceInfo = {
    rideshare: {
      title: "RideShare",
      description:
        "Save money while traveling with Jeloga RideShare. Share your ride with others going in the same direction.",
      howItWorks: [
        "Open the Jeloga app and select RideShare",
        "Enter your pickup and destination locations",
        "Get matched with other riders heading the same way",
        "Split the fare and enjoy an affordable ride",
        "Rate your experience after the trip",
      ],
      features: [
        "Save up to 50% on fares",
        "Meet new people",
        "Eco-friendly travel",
        "Safe and verified riders",
      ],
    },
    delivery: {
      title: "Delivery",
      description:
        "Send packages,documents,or food across town quickly and reliably with Jeloga Delivery.",
      howItWorks: [
        "Select Delivery in the app",
        "Enter pickup and dropoff locations",
        "Take a photo of your package",
        "Track your delivery in real-time",
        "Confirm successful delivery",
      ],
      features: [
        "Same-day delivery",
        "Real-time tracking",
        "Insured packages",
        "Affordable rates",
      ],
    },
    decorator: {
      title: "Decorator",
      description:
        "Professional decoration services for events,homes,and offices. Transform any space beautifully.",
      howItWorks: [
        "Select Decorator service in the app",
        "Describe your decoration needs",
        "Get matched with a professional decorator",
        "Discuss design and confirm booking",
        "Decorator arrives at scheduled time",
      ],
      features: [
        "Event decoration",
        "Home styling",
        "Office makeovers",
        "Affordable packages",
      ],
    },
    appliance: {
      title: "Appliance Repair",
      description:
        "Expert appliance repair for all your home appliances. Fast,reliable,and affordable service.",
      howItWorks: [
        "Select Appliance Repair in the app",
        "Describe the appliance issue",
        "Get matched with a certified technician",
        "Technician arrives with tools",
        "Pay after successful repair",
      ],
      features: [
        "Same-day service",
        "Certified technicians",
        "Warranty on repairs",
        "All brands supported",
      ],
    },
    computer: {
      title: "Computer & Laptop Repair",
      description:
        "Professional computer and laptop repair services. We fix hardware and software issues quickly.",
      howItWorks: [
        "Book Computer Repair in the app",
        "Describe your tech problem",
        "Get matched with IT expert",
        "Technician diagnoses and repairs",
        "Data backup and security included",
      ],
      features: [
        "Hardware repairs",
        "Software troubleshooting",
        "Virus removal",
        "Data recovery",
      ],
    },
    tv: {
      title: "TV Technician",
      description:
        "Professional TV installation,mounting,and repair services for all TV brands and sizes.",
      howItWorks: [
        "Select TV Technician in the app",
        "Specify TV brand and issue",
        "Get matched with TV specialist",
        "Technician brings necessary equipment",
        "Quality service guaranteed",
      ],
      features: [
        "Wall mounting",
        "Repair all brands",
        "Cable management",
        "Home theater setup",
      ],
    },
    gas: {
      title: "Gas Technician",
      description:
        "Safe and certified gas appliance installation and repair. Your safety is our priority.",
      howItWorks: [
        "Book Gas Technician service",
        "Describe gas appliance issue",
        "Certified gas expert assigned",
        "Safety inspection included",
        "Professional installation or repair",
      ],
      features: [
        "Licensed professionals",
        "Safety certified",
        "All gas appliances",
        "Emergency service",
      ],
    },
    cleaning: {
      title: "Cleaning Services",
      description:
        "Professional cleaning services for homes,offices,and commercial spaces. Spotless results guaranteed.",
      howItWorks: [
        "Select Cleaning Service in the app",
        "Choose cleaning package",
        "Schedule your preferred time",
        "Professional cleaners arrive",
        "Enjoy your clean space",
      ],
      features: [
        "Deep cleaning",
        "Eco-friendly products",
        "Flexible scheduling",
        "Trained professionals",
      ],
    },
    tiler: {
      title: "Tiler",
      description:
        "Expert tiling services for floors,walls,bathrooms,and kitchens. Quality workmanship guaranteed.",
      howItWorks: [
        "Book Tiler service in the app",
        "Describe your tiling project",
        "Get matched with expert tiler",
        "Discuss materials and design",
        "Professional installation begins",
      ],
      features: [
        "Floor tiling",
        "Wall tiling",
        "Bathroom renovation",
        "Kitchen backsplash",
      ],
    },
    construction: {
      title: "Construction",
      description:
        "Professional construction and renovation services for residential and commercial projects.",
      howItWorks: [
        "Select Construction service",
        "Describe your project scope",
        "Get matched with contractors",
        "Receive quote and timeline",
        "Construction work begins",
      ],
      features: [
        "New construction",
        "Renovations",
        "Extensions",
        "Commercial projects",
      ],
    },
    removals: {
      title: "Removals",
      description:
        "Professional moving and removals service. Safe,efficient,and stress-free relocations.",
      howItWorks: [
        "Book Removals in the app",
        "List items to be moved",
        "Get matched with moving team",
        "Pack and load assistance",
        "Deliver to new location",
      ],
      features: [
        "Home relocations",
        "Office moving",
        "Packing service",
        "Insured moves",
      ],
    },
    gardening: {
      title: "Gardening",
      description:
        "Professional gardening and landscaping services. Keep your outdoor space beautiful year-round.",
      howItWorks: [
        "Select Gardening service",
        "Describe garden maintenance needs",
        "Get matched with gardener",
        "Schedule regular or one-time service",
        "Enjoy your beautiful garden",
      ],
      features: [
        "Lawn maintenance",
        "Landscaping",
        "Tree trimming",
        "Garden design",
      ],
    },
    carrepair: {
      title: "Car Repair",
      description:
        "Professional car repair and maintenance services. Keep your vehicle running smoothly.",
      howItWorks: [
        "Book Car Repair in the app",
        "Describe vehicle issue",
        "Get matched with mechanic",
        "Mechanic arrives with tools",
        "Professional repair on-site",
      ],
      features: [
        "Mobile mechanics",
        "All car brands",
        "Fair pricing",
        "Quality parts",
      ],
    },
    locksmith: {
      title: "Lock Smith",
      description:
        "Professional locksmith services available 24/7. Emergency lockout assistance and security solutions.",
      howItWorks: [
        "Select Lock Smith service",
        "Describe your lock issue",
        "Get matched with locksmith",
        "Fast emergency response",
        "Professional lock service",
      ],
      features: [
        "24/7 emergency service",
        "Lock installation",
        "Key duplication",
        "Security upgrades",
      ],
    },
    handyman: {
      title: "Handyman Services",
      description:
        "Select handyman service of your choice and download the app to enjoy our services. We provide professional handyman services to make your life easier.",
      features: [
        "Professional and verified service providers",
        "Wide range of home and office services",
        "Flexible scheduling",
        "Transparent pricing",
        "Quality guaranteed work",
        "Quick response time",
      ],
      howItWorks: [
        "Download the Jeloga app",
        "Browse available handyman services",
        "Select your desired service",
        "Choose a convenient time",
        "Get matched with a professional",
        "Enjoy quality service",
      ],
    },
  };
  window.jelogaServiceInfo = serviceInfo;
  const serviceModal = document.getElementById("serviceModal");
  const closeServiceModal = document.getElementById("closeServiceModal");
  const serviceModalBody = document.getElementById("serviceModalBody");
  const serviceCards = document.querySelectorAll(".service-card");
  const modalActionMarkup =
    '<button type="button" class="btn-primary-large" id="serviceModalAppBtn">Get the App</button>';
  function openServiceDetails(card) {
    if (!card) return;
    const serviceName = card.getAttribute("data-service");
    if (serviceName && serviceInfo[serviceName]) {
      showServiceModal(serviceName);
    }
  }
  serviceCards.forEach((card) => {
    card.setAttribute("aria-label", `${card.querySelector("h3")?.textContent || "Service"} details`);
    card.addEventListener("click", function () {
      openServiceDetails(this);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openServiceDetails(this);
      }
    });
  });
  function showServiceModal(serviceName) {
    const info = serviceInfo[serviceName];
    if (!info || !serviceModal || !serviceModalBody) return;
    let howItWorksHTML = "";
    if (info.howItWorks) {
      howItWorksHTML = `<section class="service-modal-section"><h3>How It Works</h3><ul>${info.howItWorks.map((step) => `<li>${step}</li>`).join("")}</ul></section>`;
    }
    let featuresHTML = "";
    if (info.features) {
      featuresHTML = `<section class="service-modal-section"><h3>Features</h3><ul>${info.features.map((feature) => `<li>${feature}</li>`).join("")}</ul></section>`;
    }
    serviceModalBody.innerHTML = `<div class="service-modal-body"><div class="service-modal-header"><span class="service-modal-eyebrow">Jeloga Service</span><h2 id="serviceModalTitle">${info.title}</h2><p class="service-modal-lead">${info.description}</p></div><div class="service-modal-sections">${howItWorksHTML}${featuresHTML}</div><div class="service-modal-cta"><div><h3>Ready to book ${info.title}?</h3><p>Download the Jeloga app to request this service and explore more options.</p></div>${modalActionMarkup}</div></div>`;
    serviceModal.classList.add("active");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const serviceModalAppBtn = document.getElementById("serviceModalAppBtn");
    if (serviceModalAppBtn) {
      serviceModalAppBtn.addEventListener("click", () => {
        hideServiceModal();
        const appModal = document.getElementById("appModal");
        if (appModal) {
          appModal.classList.add("active");
          document.body.style.overflow = "hidden";
        }
      });
      serviceModalAppBtn.focus();
    }
  }
  function hideServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.remove("active");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  if (closeServiceModal) {
    closeServiceModal.addEventListener("click", hideServiceModal);
  }
  if (serviceModal) {
    serviceModal.addEventListener("click", (e) => {
      if (
        e.target === serviceModal ||
        e.target.classList.contains("service-modal-overlay")
      ) {
        hideServiceModal();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      serviceModal &&
      serviceModal.classList.contains("active")
    ) {
      hideServiceModal();
    }
  });
  const driverForm = document.getElementById("driverRegistrationForm");
  const successMessage = document.getElementById("successMessage");
  if (driverForm) {
    driverForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const formData = new FormData(driverForm);
      const data = {
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        city: formData.get("city"),
        licenseNumber: formData.get("licenseNumber"),
        experience: formData.get("experience"),
        carInterest: formData.get("carInterest"),
        message: formData.get("message") || "N/A",
        submittedAt: new Date().toLocaleString(),
      };
      const submitBtn = driverForm.querySelector(".btn-submit-form");
      const btnText = submitBtn.querySelector(".btn-text");
      const btnLoading = submitBtn.querySelector(".btn-loading");
      submitBtn.disabled = true;
      btnText.style.display = "none";
      btnLoading.style.display = "flex";
      const emailBody =
        ` New Driver Registration-JELOGA Driver Information:━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Full Name:${data.fullName}Email:${data.email}Phone:${data.phone}City:${data.city}License Information:━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ License Number:${data.licenseNumber}Driving Experience:${data.experience}Car Hire Purchase:━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Interest:${data.carInterest}Additional Information:━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ${data.message}Submitted:${data.submittedAt}`.trim();
      try {
        const subject = encodeURIComponent(
          `New Driver Registration-${data.fullName}`,
        );
        const body = encodeURIComponent(emailBody);
        const mailtoLink = `mailto:support@jeloga.com?subject=${subject}&body=${body}`;
        await new Promise((resolve) => setTimeout(resolve, 1500));
        window.location.href = mailtoLink;
        driverForm.style.display = "none";
        successMessage.style.display = "block";
        driverForm.reset();
        setTimeout(() => {
          submitBtn.disabled = false;
          btnText.style.display = "inline";
          btnLoading.style.display = "none";
        }, 2000);
      } catch (error) {
        console.error("Form submission error:", error);
        alert(
          "There was an error submitting the form. Please try again or contact us directly.",
        );
        submitBtn.disabled = false;
        btnText.style.display = "inline";
        btnLoading.style.display = "none";
      }
    });
  }
  const driverSignupBtn = document.querySelector(".driver-signup-btn");
  if (driverSignupBtn) {
    driverSignupBtn.addEventListener("click", function () {
      const registrationSection = document.getElementById("register-driver");
      if (registrationSection) {
        registrationSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
  const rentalModal = document.getElementById("rentalModal");
  const rentCarBtn = document.querySelector(".rent-car-btn");
  const rentalModalClose = document.getElementById("rentalModalClose");
  const hirePurchaseForm = document.getElementById("hirePurchaseForm");
  const rentalSuccessMessage = document.getElementById("rentalSuccessMessage");
  if (rentCarBtn) {
    rentCarBtn.addEventListener("click", function () {
      if (rentalModal) {
        rentalModal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  }
  function closeRentalModal() {
    if (rentalModal) {
      rentalModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }
  if (rentalModalClose) {
    rentalModalClose.addEventListener("click", closeRentalModal);
  }
  if (rentalModal) {
    rentalModal.addEventListener("click", (e) => {
      if (
        e.target === rentalModal ||
        e.target.classList.contains("rental-modal-overlay")
      ) {
        closeRentalModal();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      rentalModal &&
      rentalModal.classList.contains("active")
    ) {
      closeRentalModal();
    }
  });
  if (hirePurchaseForm) {
    hirePurchaseForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const formData = new FormData(hirePurchaseForm);
      const dateOfBirth = formData.get("dateOfBirth");
      if (dateOfBirth) {
        const birthDate = new Date(dateOfBirth);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (
          monthDiff < 0 ||
          (monthDiff === 0 && today.getDate() < birthDate.getDate())
        ) {
          age--;
        }
        if (age < 18) {
          alert(
            "❌ ELIGIBILITY ERROR\n\nYou must be at least 18 years old to apply for hire purchase.\n\nCurrent Age:" +
              age +
              " years\nRequired:18+years",
          );
          return;
        }
      }
      const idNumber = formData.get("idNumber");
      const idTypes = formData.getAll("idType");
      if (idTypes.includes("NIN") && idNumber) {
        const ninPattern = /^\d{11}$/;
        if (!ninPattern.test(idNumber.replace(/\s/g, ""))) {
          alert(
            "❌ NIN FORMAT ERROR\n\nNational Identity Number(NIN)must be exactly 11 digits.\n\nExample:12345678901\n\nPlease check and correct your NIN.",
          );
          return;
        }
      }
      const phoneNumber = formData.get("phoneNumber");
      const phonePattern = /^(070|080|081|090|091)\d{8}$/;
      if (phoneNumber && !phonePattern.test(phoneNumber.replace(/\s/g, ""))) {
        alert(
          "❌ PHONE NUMBER ERROR\n\nPlease enter a valid Nigerian phone number.\n\nFormat:0801234567 or 0701234567\n\nYour number:" +
            phoneNumber,
        );
        return;
      }
      const email = formData.get("email");
      if (email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          alert(
            "❌ EMAIL FORMAT ERROR\n\nPlease enter a valid email address.\n\nExample:yourname@gmail.com",
          );
          return;
        }
      }
      const accountNumber = formData.get("accountNumber");
      if (accountNumber) {
        const accountPattern = /^\d{10}$/;
        if (!accountPattern.test(accountNumber.replace(/\s/g, ""))) {
          alert(
            "❌ ACCOUNT NUMBER ERROR\n\nNigerian bank account numbers must be exactly 10 digits.\n\nExample:0123456789\n\nYour input:" +
              accountNumber,
          );
          return;
        }
      }
      const licenseNumber = formData.get("licenseNumber");
      if (licenseNumber && licenseNumber.length < 5) {
        alert(
          "❌ LICENSE NUMBER ERROR\n\nPlease enter a valid driver license number.",
        );
        return;
      }
      const licenseExpiry = formData.get("licenseExpiry");
      if (licenseExpiry) {
        const expiryDate = new Date(licenseExpiry);
        const today = new Date();
        if (expiryDate < today) {
          alert(
            "❌ EXPIRED LICENSE\n\nYour driver license has expired.\n\nExpiry Date:" +
              expiryDate.toLocaleDateString() +
              "\n\nPlease renew your license before applying.",
          );
          return;
        }
      }
      const idTypesArray = [];
      formData.getAll("idType").forEach((val) => idTypesArray.push(val));
      const platforms = [];
      formData.getAll("platforms").forEach((val) => platforms.push(val));
      const data = {
        fullName: formData.get("fullName"),
        otherNames: formData.get("otherNames"),
        gender: formData.get("gender"),
        dateOfBirth: formData.get("dateOfBirth"),
        maritalStatus: formData.get("maritalStatus"),
        nationality: formData.get("nationality"),
        stateOfOrigin: formData.get("stateOfOrigin"),
        lga: formData.get("lga"),
        permanentAddress: formData.get("permanentAddress"),
        currentAddress: formData.get("currentAddress"),
        phoneNumber: formData.get("phoneNumber"),
        altPhone: formData.get("altPhone"),
        email: formData.get("email"),
        idTypes: idTypesArray.join(","),
        idNumber: formData.get("idNumber"),
        licenseNumber: formData.get("licenseNumber"),
        licenseExpiry: formData.get("licenseExpiry"),
        drivingExperience: formData.get("drivingExperience"),
        previousJobs: formData.get("previousJobs"),
        rideHailingExp: formData.get("rideHailingExp"),
        platforms: platforms.join(","),
        existingLoan: formData.get("existingLoan"),
        loanDetails: formData.get("loanDetails"),
        bankName: formData.get("bankName"),
        accountName: formData.get("accountName"),
        accountNumber: formData.get("accountNumber"),
        weeklyIncome: formData.get("weeklyIncome"),
        otherIncome: formData.get("otherIncome"),
        nextOfKinName: formData.get("nextOfKinName"),
        nextOfKinRelation: formData.get("nextOfKinRelation"),
        nextOfKinPhone: formData.get("nextOfKinPhone"),
        nextOfKinAddress: formData.get("nextOfKinAddress"),
        nextOfKinWorkplace: formData.get("nextOfKinWorkplace"),
        guarantor1Name: formData.get("guarantor1Name"),
        guarantor1Relation: formData.get("guarantor1Relation"),
        guarantor1Phone: formData.get("guarantor1Phone"),
        guarantor1Address: formData.get("guarantor1Address"),
        guarantor1Workplace: formData.get("guarantor1Workplace"),
        guarantor2Name: formData.get("guarantor2Name"),
        guarantor2Relation: formData.get("guarantor2Relation"),
        guarantor2Phone: formData.get("guarantor2Phone"),
        guarantor2Address: formData.get("guarantor2Address"),
        guarantor2Workplace: formData.get("guarantor2Workplace"),
        hearAbout: formData.get("hearAbout"),
        submittedAt: new Date().toLocaleString(),
      };
      const submitBtn = hirePurchaseForm.querySelector(".btn-submit-form");
      const btnText = submitBtn.querySelector(".btn-text");
      const btnLoading = submitBtn.querySelector(".btn-loading");
      submitBtn.disabled = true;
      btnText.style.display = "none";
      btnLoading.style.display = "flex";
      const emailBody =
        ` JELOGA CAR HIRE PURCHASE APPLICATION ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 📋 SECTION A:APPLICANT PERSONAL INFORMATION ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Full Name:${data.fullName}Other Names:${data.otherNames || "N/A"}Gender:${data.gender}Date of Birth:${data.dateOfBirth}Marital Status:${data.maritalStatus}Nationality:${data.nationality}State of Origin:${data.stateOfOrigin}LGA:${data.lga}Permanent Address:${data.permanentAddress}Current Address:${data.currentAddress}Phone Number:${data.phoneNumber}Alternative Phone:${data.altPhone || "N/A"}Email:${data.email || "N/A"}🆔 SECTION B:IDENTIFICATION & VERIFICATION ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ID Types:${data.idTypes}ID Number:${data.idNumber}License Number:${data.licenseNumber}License Expiry:${data.licenseExpiry}🚗 SECTION C:DRIVING & WORK HISTORY ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Driving Experience:${data.drivingExperience}Previous Jobs:${data.previousJobs || "N/A"}Ride-hailing Experience:${data.rideHailingExp}Platforms:${data.platforms || "N/A"}Existing Loan:${data.existingLoan}Loan Details:${data.loanDetails || "N/A"}💰 SECTION D:FINANCIAL DETAILS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Bank Name:${data.bankName}Account Name:${data.accountName}Account Number:${data.accountNumber}Weekly Income:₦${data.weeklyIncome}Other Income:${data.otherIncome || "N/A"}👨‍👩‍👧 SECTION E:NEXT OF KIN ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Name:${data.nextOfKinName}Relationship:${data.nextOfKinRelation}Phone:${data.nextOfKinPhone}Address:${data.nextOfKinAddress}Workplace:${data.nextOfKinWorkplace || "N/A"}🤝 SECTION F:GUARANTOR 1 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Name:${data.guarantor1Name}Relationship:${data.guarantor1Relation}Phone:${data.guarantor1Phone}Address:${data.guarantor1Address}Workplace:${data.guarantor1Workplace}🤝 SECTION G:GUARANTOR 2 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Name:${data.guarantor2Name}Relationship:${data.guarantor2Relation}Phone:${data.guarantor2Phone}Address:${data.guarantor2Address}Workplace:${data.guarantor2Workplace}📢 HOW DID YOU HEAR ABOUT US ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ Source:${data.hearAbout || "N/A"}⏰ SUBMISSION TIME ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ${data.submittedAt}⚠️ NOTE:Applicant has uploaded ID cards,passport photo,and guarantor documents. Please retrieve these files from the form submission system. `.trim();
      try {
        const subject = encodeURIComponent(
          `NEW HIRE PURCHASE APPLICATION-${data.fullName}`,
        );
        const body = encodeURIComponent(emailBody);
        const recipients = "support@jeloga.com";
        const mailtoLink = `mailto:${recipients}?subject=${subject}&body=${body}`;
        await new Promise((resolve) => setTimeout(resolve, 1500));
        window.location.href = mailtoLink;
        hirePurchaseForm.style.display = "none";
        rentalSuccessMessage.style.display = "block";
        hirePurchaseForm.reset();
        setTimeout(() => {
          submitBtn.disabled = false;
          btnText.style.display = "inline";
          btnLoading.style.display = "none";
          hirePurchaseForm.style.display = "flex";
          rentalSuccessMessage.style.display = "none";
          closeRentalModal();
        }, 4000);
      } catch (error) {
        console.error("Form submission error:", error);
        alert(
          "There was an error submitting the form. Please try again or contact us directly at support@jeloga.com",
        );
        submitBtn.disabled = false;
        btnText.style.display = "inline";
        btnLoading.style.display = "none";
      }
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const heroForm = document.getElementById("heroLeadForm");
  if (!heroForm) return;
  heroForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = document.getElementById("leadName").value.trim();
    const email =
      (document.getElementById("leadEmail") &&
        document.getElementById("leadEmail").value.trim()) ||
      "";
    const phone = document.getElementById("leadPhone").value.trim();
    if (!phone) {
      alert("Please enter a phone number");
      return;
    }
    const entry = {
      name: name || "-",
      email: email || "-",
      phone: phone,
      page: window.location.pathname,
      timestamp: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem("jelogaLeads") || "[]");
      existing.push(entry);
      localStorage.setItem("jelogaLeads", JSON.stringify(existing));
    } catch (err) {
      console.warn("Local save failed", err);
    }
    const sheetUrl = heroForm.getAttribute("data-sheet-url");
    if (sheetUrl) {
      try {
        await fetch(sheetUrl, {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify({ type: "lead", data: entry }),
        });
      } catch (err) {
        console.warn("Posting to sheet failed", err);
      }
    }
    const action = heroForm.getAttribute("action");
    if (action && action.includes("formsubmit.co")) {
      try {
        console.log("Posting lead to FormSubmit(full form data)", action);
        const fullFormData = new FormData(heroForm);
        fullFormData.set("name", entry.name);
        fullFormData.set("email", entry.email);
        fullFormData.set("phone", entry.phone);
        await fetch(action, {
          method: "POST",
          mode: "no-cors",
          body: fullFormData,
        });
        let statusEl = document.getElementById("formSubmitStatus");
        if (!statusEl) {
          statusEl = document.createElement("div");
          statusEl.id = "formSubmitStatus";
          statusEl.style.cssText =
            "margin-top:8px;color:#cbd5e1;font-size:13px;text-align:center;";
          heroForm.appendChild(statusEl);
        }
        statusEl.textContent = "Submission attempted — check email/Spam";
      } catch (err) {
        console.warn("FormSubmit post failed", err);
        let statusEl = document.getElementById("formSubmitStatus");
        if (!statusEl) {
          statusEl = document.createElement("div");
          statusEl.id = "formSubmitStatus";
          statusEl.style.cssText =
            "margin-top:8px;color:#ffb4a2;font-size:13px;text-align:center;";
          heroForm.appendChild(statusEl);
        }
        statusEl.textContent = "Submission attempt failed(see console)";
      }
    }
    const submitBtn = heroForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = "Thanks — we will contact you";
      submitBtn.disabled = true;
    }
    const leadModalEl = document.getElementById("leadModal");
    setTimeout(() => {
      if (leadModalEl && leadModalEl.classList.contains("active")) {
        leadModalEl.classList.remove("active");
        document.body.style.overflow = "";
        leadModalEl.setAttribute("aria-hidden", "true");
      }
    }, 2500);
    setTimeout(() => {
      if (submitBtn) {
        submitBtn.textContent = "Join & Get Updates";
        submitBtn.disabled = false;
      }
      heroForm.reset();
      try {
        localStorage.setItem("jelogaJoined", "1");
      } catch (e) {}
    }, 4000);
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const leadModal = document.getElementById("leadModal");
  const openButtons = document.querySelectorAll("#openLeadModalBtn,[data-open-lead-modal='true']");
  const closeBtn = document.getElementById("leadModalClose");
  const overlay = document.getElementById("leadModalOverlay");
  if (!leadModal) return;
  function shouldAutoOpenModal() {
    try {
      if (localStorage.getItem("jelogaJoined") === "1") {
        return false;
      }
      if (sessionStorage.getItem("jelogaLeadModalShown") === "1") {
        return false;
      }
      sessionStorage.setItem("jelogaLeadModalShown", "1");
    } catch (err) {
      console.warn("Lead modal state check failed", err);
    }
    return true;
  }
  function openModal() {
    leadModal.classList.add("active");
    document.body.style.overflow = "hidden";
    leadModal.setAttribute("aria-hidden", "false");
  }
  function closeModal() {
    leadModal.classList.remove("active");
    document.body.style.overflow = "";
    leadModal.setAttribute("aria-hidden", "true");
  }
  openButtons.forEach((button) => button.addEventListener("click", openModal));
  closeBtn && closeBtn.addEventListener("click", closeModal);
  overlay && overlay.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  if (shouldAutoOpenModal()) {
    setTimeout(() => {
      try {
        recordVisit();
      } catch (e) {}
      openModal();
    }, 1200);
  }
});
function recordVisit() {
  try {
    const count =
      parseInt(localStorage.getItem("jelogaVisitCount") || "0", 10) + 1;
    localStorage.setItem("jelogaVisitCount", String(count));
    const events = JSON.parse(
      localStorage.getItem("jelogaVisitEvents") || "[]",
    );
    const evt = {
      type: "visit",
      page: window.location.pathname,
      timestamp: new Date().toISOString(),
    };
    events.push(evt);
    localStorage.setItem("jelogaVisitEvents", JSON.stringify(events));
    const heroForm = document.getElementById("heroLeadForm");
    const sheetUrl = heroForm && heroForm.getAttribute("data-sheet-url");
    if (sheetUrl) {
      fetch(sheetUrl, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({ type: "visit", data: evt }),
      }).catch((err) => console.warn("Visit post failed", err));
    }
  } catch (err) {
    console.warn("recordVisit failed", err);
  }
}
function togglePlatforms(value) {
  const platformsGroup = document.getElementById("platformsGroup");
  if (platformsGroup) {
    platformsGroup.style.display = value === "yes" ? "block" : "none";
  }
}
function toggleLoanDetails(value) {
  const loanDetailsGroup = document.getElementById("loanDetailsGroup");
  if (loanDetailsGroup) {
    loanDetailsGroup.style.display = value === "yes" ? "block" : "none";
  }
}
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
        }
      });
      item.classList.toggle("active");
    });
  });
});
function acceptCookies() {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `cookieConsent=accepted;expires=${expires.toUTCString()};path=/;SameSite=Strict;Secure`;
  localStorage.setItem("cookieConsent", "accepted");
  document.getElementById("cookieConsent").classList.remove("show");
}
function declineCookies() {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `cookieConsent=declined;expires=${expires.toUTCString()};path=/;SameSite=Strict;Secure`;
  localStorage.setItem("cookieConsent", "declined");
  document.getElementById("cookieConsent").classList.remove("show");
}
document.addEventListener("DOMContentLoaded", function () {
  const cookieConsent = localStorage.getItem("cookieConsent");
  if (!cookieConsent) {
    setTimeout(() => {
      const banner = document.getElementById("cookieConsent");
      if (banner) {
        banner.classList.add("show");
      }
    }, 2000);
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const selectors = [
    ".hero-modern img.logo-img",
    ".hero-modern .hero-grid img",
    "img.menu-main-logo",
    "img.modal-logo",
    ".hero-images img",
    ".logo-img",
  ];
  const imgs = new Set();
  selectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((i) => imgs.add(i));
  });
  const fallback = "logo.svg";
  imgs.forEach((img) => {
    if (!img) return;
    const setFallback = () => {
      if (img.dataset.jlFallback) return;
      img.dataset.jlFallback = "1";
      try {
        img.src = fallback;
      } catch (e) {}
    };
    img.addEventListener("error", setFallback);
    if (img.complete && img.naturalWidth === 0) {
      setFallback();
    }
  });
  const _pre = new Image();
  _pre.src = fallback;
});
document.addEventListener("DOMContentLoaded", function () {
  const calculateBtn = document.getElementById("calculateFareBtn");
  const resultSection = document.getElementById("calculatorResult");
  const bookNowBtn = document.getElementById("bookNowBtn");
  const useLocationBtn = document.getElementById("useMyLocation");
  const pickupInput = document.getElementById("pickupLocation");
  const dropoffInput = document.getElementById("dropoffLocation");
  const distanceInput = document.getElementById("distance");
  let pickupCoords = null;
  let dropoffCoords = null;
  function calculateDrivingDistance(lat1, lon1, lat2, lon2, callback) {
    const url = `https://router.project-osrm.org/route/v1/driving/${lon1},${lat1};${lon2},${lat2}?overview=false`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data.code === "Ok" && data.routes && data.routes.length > 0) {
          const distanceKm = Math.round(data.routes[0].distance / 1000);
          callback(distanceKm);
        } else {
          const straightDistance = calculateStraightDistance(
            lat1,
            lon1,
            lat2,
            lon2,
          );
          callback(straightDistance);
        }
      })
      .catch((error) => {
        console.error("Routing error:", error);
        const straightDistance = calculateStraightDistance(
          lat1,
          lon1,
          lat2,
          lon2,
        );
        callback(straightDistance);
      });
  }
  function calculateStraightDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return Math.round(distance);
  }
  function geocodeAddress(address, callback) {
    if (!address || address.trim() === "") {
      callback(null);
      return;
    }
    fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
    )
      .then((response) => response.json())
      .then((data) => {
        if (data && data.length > 0) {
          callback({
            lat: parseFloat(data[0].lat),
            lon: parseFloat(data[0].lon),
          });
        } else {
          callback(null);
        }
      })
      .catch((error) => {
        console.error("Geocoding error:", error);
        callback(null);
      });
  }
  function autoCalculateDistance() {
    const pickup = pickupInput.value.trim();
    const dropoff = dropoffInput.value.trim();
    if (pickup && dropoff) {
      distanceInput.placeholder = "Calculating...";
      distanceInput.value = "";
      if (pickupCoords) {
        geocodeAddress(dropoff, function (coords) {
          if (coords) {
            dropoffCoords = coords;
            calculateDrivingDistance(
              pickupCoords.lat,
              pickupCoords.lon,
              dropoffCoords.lat,
              dropoffCoords.lon,
              function (distance) {
                distanceInput.value = distance;
                distanceInput.placeholder = "e.g.,10";
                distanceInput.style.borderColor = "#10B981";
                setTimeout(() => {
                  distanceInput.style.borderColor = "";
                }, 2000);
              },
            );
          } else {
            distanceInput.placeholder = "e.g.,10";
          }
        });
      } else {
        geocodeAddress(pickup, function (pickupC) {
          if (pickupC) {
            pickupCoords = pickupC;
            geocodeAddress(dropoff, function (dropoffC) {
              if (dropoffC) {
                dropoffCoords = dropoffC;
                calculateDrivingDistance(
                  pickupCoords.lat,
                  pickupCoords.lon,
                  dropoffCoords.lat,
                  dropoffCoords.lon,
                  function (distance) {
                    distanceInput.value = distance;
                    distanceInput.placeholder = "e.g.,10";
                    distanceInput.style.borderColor = "#10B981";
                    setTimeout(() => {
                      distanceInput.style.borderColor = "";
                    }, 2000);
                  },
                );
              } else {
                distanceInput.placeholder = "e.g.,10";
              }
            });
          } else {
            distanceInput.placeholder = "e.g.,10";
          }
        });
      }
    }
  }
  if (useLocationBtn && pickupInput) {
    useLocationBtn.addEventListener("click", function () {
      if ("geolocation" in navigator) {
        useLocationBtn.classList.add("loading");
        pickupInput.placeholder = "Getting your location...";
        navigator.geolocation.getCurrentPosition(
          function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            pickupCoords = { lat: lat, lon: lon };
            fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
            )
              .then((response) => response.json())
              .then((data) => {
                if (data && data.display_name) {
                  pickupInput.value = data.display_name;
                } else {
                  pickupInput.value = `${lat.toFixed(4)},${lon.toFixed(4)}`;
                }
                useLocationBtn.classList.remove("loading");
                pickupInput.placeholder = "Enter pick-up address";
                if (dropoffInput.value.trim()) {
                  autoCalculateDistance();
                }
              })
              .catch((error) => {
                console.error("Geocoding error:", error);
                pickupInput.value = `${lat.toFixed(4)},${lon.toFixed(4)}`;
                useLocationBtn.classList.remove("loading");
                pickupInput.placeholder = "Enter pick-up address";
                if (dropoffInput.value.trim()) {
                  autoCalculateDistance();
                }
              });
          },
          function (error) {
            useLocationBtn.classList.remove("loading");
            pickupInput.placeholder = "Enter pick-up address";
            let errorMessage = "Unable to get your location. ";
            switch (error.code) {
              case error.PERMISSION_DENIED:
                errorMessage += "Please enable location access.";
                break;
              case error.POSITION_UNAVAILABLE:
                errorMessage += "Location information unavailable.";
                break;
              case error.TIMEOUT:
                errorMessage += "Request timed out.";
                break;
              default:
                errorMessage += "An unknown error occurred.";
            }
            alert(errorMessage);
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
        );
      } else {
        alert(
          "Geolocation is not supported by your browser. Please enter your location manually.",
        );
      }
    });
  }
  const pricing = {
    standard: { baseFare: 500, perKm: 150, name: "Jeloga Standard" },
    comfort: { baseFare: 800, perKm: 200, name: "Jeloga Comfort" },
    xl: { baseFare: 1200, perKm: 250, name: "Jeloga XL" },
  };
  const serviceFeePercent = 0.05;
  const competitorFeePercent = 0.2;
  function calculateFare() {
    const distance = parseFloat(document.getElementById("distance").value);
    const rideType = document.getElementById("rideType").value;
    const pickupLocation = document
      .getElementById("pickupLocation")
      .value.trim();
    const dropoffLocation = document
      .getElementById("dropoffLocation")
      .value.trim();
    if (!pickupLocation) {
      alert("Please enter a pick-up location");
      document.getElementById("pickupLocation").focus();
      return;
    }
    if (!dropoffLocation) {
      alert("Please enter a drop-off location");
      document.getElementById("dropoffLocation").focus();
      return;
    }
    if (!distance || distance <= 0) {
      alert("Please enter a valid distance(minimum 1 KM)");
      document.getElementById("distance").focus();
      return;
    }
    if (distance > 200) {
      alert(
        "Maximum distance is 200 KM. For longer trips,please contact support.",
      );
      document.getElementById("distance").focus();
      return;
    }
    const selectedPricing = pricing[rideType];
    const baseFare = selectedPricing.baseFare;
    const distanceFare = distance * selectedPricing.perKm;
    const subtotal = baseFare + distanceFare;
    const serviceFee = subtotal * serviceFeePercent;
    const totalFare = subtotal + serviceFee;
    const competitorTotal = subtotal + subtotal * competitorFeePercent;
    const savings = competitorTotal - totalFare;
    displayResults(
      baseFare,
      distanceFare,
      serviceFee,
      totalFare,
      distance,
      savings,
    );
  }
  function displayResults(
    baseFare,
    distanceFare,
    serviceFee,
    totalFare,
    distance,
    savings,
  ) {
    document.getElementById("baseFare").textContent =
      `₦${baseFare.toLocaleString()}`;
    document.getElementById("distanceFare").textContent =
      `₦${distanceFare.toLocaleString()}`;
    document.getElementById("serviceFee").textContent =
      `₦${serviceFee.toLocaleString()}`;
    document.getElementById("distanceDisplay").textContent = distance;
    document.getElementById("fareAmount").textContent =
      `₦${Math.round(totalFare).toLocaleString()}`;
    resultSection.classList.add("show");
    setTimeout(() => {
      resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
    animateFareCounter(totalFare);
  }
  function animateFareCounter(targetValue) {
    const fareElement = document.getElementById("fareAmount");
    const duration = 1000;
    const steps = 60;
    const increment = targetValue / steps;
    let currentValue = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      currentValue += increment;
      if (step >= steps) {
        currentValue = targetValue;
        clearInterval(timer);
      }
      fareElement.textContent = `₦${Math.round(currentValue).toLocaleString()}`;
    }, duration / steps);
  }
  if (calculateBtn) {
    calculateBtn.addEventListener("click", calculateFare);
  }
  const calculatorInputs = document.querySelectorAll(".calculator-input");
  calculatorInputs.forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculateFare();
      }
    });
  });
  if (bookNowBtn) {
    bookNowBtn.addEventListener("click", function () {
      const appModal = document.getElementById("appModal");
      if (appModal) {
        appModal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  }
  if (pickupInput && dropoffInput) {
    dropoffInput.addEventListener("blur", autoCalculateDistance);
    pickupInput.addEventListener("blur", autoCalculateDistance);
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const serviceModal = document.getElementById("serviceModal");
  const serviceModalBody = document.getElementById("serviceModalBody");
  const closeServiceModal = document.getElementById("closeServiceModal");
  const appModal = document.getElementById("appModal");
  const serviceData = window.jelogaServiceInfo || {
    delivery: {
      title: "Delivery",
      description:
        "Send packages, documents, and food across town quickly and reliably with Jeloga Delivery.",
      howItWorks: [
        "Select Delivery in the app",
        "Enter pickup and drop-off locations",
        "Track your item in real time",
        "Confirm successful delivery",
      ],
      features: [
        "Same-day delivery",
        "Real-time tracking",
        "Affordable rates",
        "Reliable dispatch support",
      ],
    },
    handyman: {
      title: "Handyman Services",
      description:
        "Book trusted professionals for home and office jobs, from repairs to setup and maintenance.",
      howItWorks: [
        "Download the Jeloga app",
        "Browse available handyman services",
        "Choose your preferred service and time",
        "Get matched with a professional",
      ],
      features: [
        "Verified service providers",
        "Flexible scheduling",
        "Transparent pricing",
        "Quality work guarantee",
      ],
    },
  };
  if (!serviceModal || !serviceModalBody) return;

  function renderServiceModal(serviceName) {
    const info = serviceData[serviceName];
    if (!info) return;
    const howItWorksHTML = info.howItWorks
      ? `<section class="service-modal-section"><h3>How It Works</h3><ul>${info.howItWorks
          .map((step) => `<li>${step}</li>`)
          .join("")}</ul></section>`
      : "";
    const featuresHTML = info.features
      ? `<section class="service-modal-section"><h3>Features</h3><ul>${info.features
          .map((feature) => `<li>${feature}</li>`)
          .join("")}</ul></section>`
      : "";

    serviceModalBody.innerHTML = `<div class="service-modal-body"><div class="service-modal-header"><span class="service-modal-eyebrow">Jeloga Service</span><h2 id="serviceModalTitle">${info.title}</h2><p class="service-modal-lead">${info.description}</p></div><div class="service-modal-sections">${howItWorksHTML}${featuresHTML}</div><div class="service-modal-cta"><div><h3>Ready to book ${info.title}?</h3><p>Download the Jeloga app to request this service and explore more options.</p></div><button type="button" class="btn-primary-large" id="serviceModalAppBtn">Get the App</button></div></div>`;

    serviceModal.classList.add("active");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const serviceModalAppBtn = document.getElementById("serviceModalAppBtn");
    if (serviceModalAppBtn) {
      serviceModalAppBtn.addEventListener("click", function () {
        serviceModal.classList.remove("active");
        serviceModal.setAttribute("aria-hidden", "true");
        if (appModal) {
          appModal.classList.add("active");
          document.body.style.overflow = "hidden";
        } else {
          document.body.style.overflow = "";
        }
      });
    }
  }

  function closeModal() {
    serviceModal.classList.remove("active");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".service-card").forEach((card) => {
    if (card.dataset.serviceBound === "true") return;
    card.dataset.serviceBound = "true";
    card.addEventListener("click", function () {
      renderServiceModal(card.dataset.service);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        renderServiceModal(card.dataset.service);
      }
    });
  });

  closeServiceModal &&
    closeServiceModal.addEventListener("click", closeModal);
  serviceModal.addEventListener("click", function (e) {
    if (
      e.target === serviceModal ||
      e.target.classList.contains("service-modal-overlay")
    ) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && serviceModal.classList.contains("active")) {
      closeModal();
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const interactiveSelectors = [
    ".btn-primary",
    ".btn-secondary",
    ".btn-get-app",
    ".btn-primary-large",
    ".btn-hero-download",
    ".modal-app-btn",
    ".floating-app-btn",
    ".menu-btn",
    ".close-btn",
    ".btn-hero-cta",
    ".btn-calculate",
    ".btn-book-now",
    ".modal-close",
    ".close-service-modal",
    ".service-card",
    ".feature-card",
    ".plan-card",
    ".driver-card",
    ".testimonial-card",
    ".faq-item",
    ".calc-feature",
    ".main-service-card",
    ".about-card",
    ".support-card",
    ".safety-card",
    ".policy-content",
    ".story-stat",
    ".contact-card",
    ".mega-action-card",
    ".news-card",
    ".carousel-btn",
  ];

  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  function bindMotion(element) {
    if (!element || element.dataset.motionBound === "true") return;
    element.dataset.motionBound = "true";

    const activeClass =
      element.matches(
        ".service-card,.feature-card,.plan-card,.driver-card,.testimonial-card,.faq-item,.calc-feature,.main-service-card,.about-card,.support-card,.safety-card,.policy-content,.story-stat,.contact-card,.mega-action-card,.news-card",
      )
        ? "motion-card-active"
        : "motion-button-active";

    function updatePointerState(event) {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const xRatio = (x / rect.width) - 0.5;
      const yRatio = (y / rect.height) - 0.5;
      const isCard = activeClass === "motion-card-active";
      const rotateY = xRatio * (isCard ? 18 : 12);
      const rotateX = -yRatio * (isCard ? 16 : 10);
      const magneticX = xRatio * (isCard ? 10 : 14);
      const magneticY = yRatio * (isCard ? 10 : 14);

      element.style.setProperty("--mx", `${x}px`);
      element.style.setProperty("--my", `${y}px`);
      element.style.setProperty("--tilt-x", `${rotateX}deg`);
      element.style.setProperty("--tilt-y", `${rotateY}deg`);
      element.style.setProperty("--magnetic-x", `${magneticX}px`);
      element.style.setProperty("--magnetic-y", `${magneticY}px`);
    }

    function resetPointerState() {
      element.style.setProperty("--mx", "50%");
      element.style.setProperty("--my", "50%");
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
      element.style.setProperty("--magnetic-x", "0px");
      element.style.setProperty("--magnetic-y", "0px");
      element.classList.remove(activeClass);
    }

    element.addEventListener("pointermove", updatePointerState);
    element.addEventListener("pointerenter", updatePointerState);
    element.addEventListener("pointerleave", resetPointerState);
    element.addEventListener("pointerdown", function () {
      element.classList.add(activeClass);
    });
    element.addEventListener("pointerup", function () {
      element.classList.remove(activeClass);
    });
    element.addEventListener("blur", resetPointerState, true);
    resetPointerState();
  }

  interactiveSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach(bindMotion);
  });
});
document.addEventListener("DOMContentLoaded", function () {
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.querySelectorAll(".fade-in-section").forEach((el) => {
      el.classList.add("is-visible");
    });
    return;
  }

  const revealSelectors = [
    "main section",
    ".main-services",
    ".features-content",
    ".features-smart-grid",
    ".services-story-intro",
    ".service-category",
    ".support-header",
    ".support-grid",
    ".support-contact",
    ".policy-content",
    ".story-content",
    ".story-stats",
    ".driver-cta",
    ".driver-content",
    ".driver-earnings",
    ".city-rides-section",
    ".news-section",
    ".footer",
  ];

  const revealNodes = new Set();
  revealSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((node) => {
      if (node && !node.closest(".page-hero")) revealNodes.add(node);
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -80px 0px" },
  );

  revealNodes.forEach((node, index) => {
    node.classList.add("fade-in-section");
    node.style.setProperty("--reveal-delay", `${Math.min(index * 0.05, 0.24)}s`);
    revealObserver.observe(node);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const menuTabs = document.querySelectorAll(".mega-menu-tab");
  const menuPanels = document.querySelectorAll(".mega-menu-panel");
  const journeyTabs = document.querySelectorAll(".hero-journey-tab");
  const journeyCopyPanels = document.querySelectorAll(".hero-journey-copy");
  const journeyVisualPanels = document.querySelectorAll(".hero-journey-panel");
  const calculatorModal = document.getElementById("calculatorModal");
  const driverModal = document.getElementById("driverModal");
  const rentalModal = document.getElementById("rentalModal");
  const appModal = document.getElementById("appModal");
  const pricingModal = document.getElementById("pricingModal");
  const fullscreenMenu = document.getElementById("fullscreenMenu");

  function closeMenuIfOpen() {
    if (fullscreenMenu && fullscreenMenu.classList.contains("active")) {
      fullscreenMenu.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  function openModalById(modal, fallbackUrl) {
    if (!modal) {
      if (fallbackUrl) {
        window.location.href = fallbackUrl;
      }
      return;
    }
    closeMenuIfOpen();
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const panelName = tab.dataset.menuPanel;
      menuTabs.forEach((item) => item.classList.remove("active"));
      menuPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.menuPanel === panelName);
      });
      tab.classList.add("active");
    });
  });

  function setJourney(name) {
    journeyTabs.forEach((tab) =>
      tab.classList.toggle("active", tab.dataset.journey === name),
    );
    journeyCopyPanels.forEach((panel) =>
      panel.classList.toggle("active", panel.dataset.journey === name),
    );
    journeyVisualPanels.forEach((panel) =>
      panel.classList.toggle("active", panel.dataset.journey === name),
    );
  }

  journeyTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      setJourney(tab.dataset.journey);
    });
  });

  document.querySelectorAll("[data-open-calculator='true']").forEach((button) => {
    button.addEventListener("click", function () {
      openModalById(calculatorModal, "index.html");
    });
  });
  document.querySelectorAll("[data-open-driver='true']").forEach((button) => {
    button.addEventListener("click", function () {
      openModalById(driverModal, "index.html#driver");
    });
  });
  document.querySelectorAll("[data-open-rental='true']").forEach((button) => {
    button.addEventListener("click", function () {
      openModalById(rentalModal, "index.html#driver");
    });
  });
  document.querySelectorAll("[data-open-app='true']").forEach((button) => {
    button.addEventListener("click", function () {
      openModalById(appModal);
    });
  });
  document.querySelectorAll("[data-open-pricing='true']").forEach((button) => {
    button.addEventListener("click", function () {
      openModalById(pricingModal, "index.html");
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const modalSelectors = [
    ".app-modal",
    ".rental-modal",
    ".service-modal",
    ".lead-modal",
    ".calculator-modal",
  ];

  function getParentModal(element) {
    return element.closest(modalSelectors.join(","));
  }

  function closeAnyModal(modal) {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", function (event) {
    const closeTrigger = event.target.closest(
      ".modal-close,.modal-close-btn,.lead-modal-close,.close-service-modal,[data-close-modal='true']",
    );

    if (closeTrigger) {
      closeAnyModal(getParentModal(closeTrigger));
      return;
    }

    const modal = event.target.closest(modalSelectors.join(","));
    if (!modal) return;

    if (
      event.target === modal ||
      event.target.classList.contains("app-modal-overlay") ||
      event.target.classList.contains("service-modal-overlay") ||
      event.target.classList.contains("lead-modal-overlay") ||
      event.target.classList.contains("calculator-modal-overlay") ||
      event.target.classList.contains("rental-modal-overlay")
    ) {
      closeAnyModal(modal);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    const activeModal = document.querySelector(
      ".app-modal.active,.rental-modal.active,.service-modal.active,.lead-modal.active,.calculator-modal.active",
    );
    if (activeModal) {
      closeAnyModal(activeModal);
    }
  });
});
