/* ===========================
   QistBook - script.js
   =========================== */

/* ---------- Navbar: scroll shadow + active link ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  // Sticky shadow
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Active nav link highlight
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

  // Back to top button
  const btn = document.getElementById("backToTop");
  if (btn) {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }
});

/* ---------- Hamburger menu ---------- */
const hamburger = document.getElementById("hamburger");
const navLinksEl = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinksEl.classList.toggle("open");
});

// Close menu on link click
navLinksEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinksEl.classList.remove("open");
  });
});

/* ---------- Scroll Reveal ---------- */
const revealEls = document.querySelectorAll(".reveal, .reveal-right");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.closest(".features-grid, .stats-grid")
          ? Array.from(entry.target.parentElement.children).indexOf(
              entry.target,
            ) * 80
          : 0;
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ---------- Counter Animation ---------- */
const counters = document.querySelectorAll(".stat-number[data-target]");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 1400;
        const step = Math.ceil(duration / target);
        let current = 0;

        const timer = setInterval(() => {
          current += 1;
          el.textContent = current + suffix;
          if (current >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          }
        }, step);

        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((counter) => counterObserver.observe(counter));

/* ---------- Carousel (single-slide mode) ---------- */
const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
const totalSlides = track ? track.children.length : 0;

function updateCarousel() {
  if (!track) return;

  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  if (prevBtn) {
    prevBtn.disabled = currentSlide === 0;
    prevBtn.style.opacity = currentSlide === 0 ? "0.4" : "1";
  }
  if (nextBtn) {
    nextBtn.disabled = currentSlide >= totalSlides - 1;
    nextBtn.style.opacity = currentSlide >= totalSlides - 1 ? "0.4" : "1";
  }
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    if (currentSlide > 0) {
      currentSlide--;
      updateCarousel();
    }
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (currentSlide < totalSlides - 1) {
      currentSlide++;
      updateCarousel();
    }
  });
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    currentSlide = parseInt(dot.getAttribute("data-index"), 10);
    updateCarousel();
  });
});

// Touch / swipe support
let touchStartX = 0;

if (track) {
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  track.addEventListener(
    "touchend",
    (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        if (diff > 0 && currentSlide < totalSlides - 1) {
          currentSlide++;
        } else if (diff < 0 && currentSlide > 0) {
          currentSlide--;
        }
        updateCarousel();
      }
    },
    { passive: true },
  );
}

// Auto-play
function startAutoPlay() {
  return setInterval(() => {
    currentSlide = currentSlide < totalSlides - 1 ? currentSlide + 1 : 0;
    updateCarousel();
  }, 3500);
}

let autoPlayTimer = startAutoPlay();

if (track) {
  track.addEventListener("mouseenter", () => clearInterval(autoPlayTimer));
  track.addEventListener("mouseleave", () => {
    autoPlayTimer = startAutoPlay();
  });
}

updateCarousel();

/* ---------- Back to Top Button ---------- */
const backBtn = document.createElement("button");
backBtn.id = "backToTop";
backBtn.className = "back-to-top";
backBtn.setAttribute("aria-label", "Back to top");
backBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
document.body.appendChild(backBtn);

backBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- Smooth scroll for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

/* ---------- Feedback Form ---------- */
const fbMsgEl = document.getElementById("fb-msg");
const fbCharEl = document.getElementById("fb-char");

// Live character counter
if (fbMsgEl && fbCharEl) {
  fbMsgEl.addEventListener("input", () => {
    fbCharEl.textContent = fbMsgEl.value.length;
  });
}

// Send button
const btnSendFeedback = document.getElementById("btnSendFeedback");

if (btnSendFeedback) {
  btnSendFeedback.addEventListener("click", () => {
    const name = (document.getElementById("fb-name")?.value || "").trim();
    const email = (document.getElementById("fb-email")?.value || "").trim();
    const type = (document.getElementById("fb-type")?.value || "").trim();
    const message = (document.getElementById("fb-msg")?.value || "").trim();

    const errorBanner = document.getElementById("feedbackError");
    const successBanner = document.getElementById("feedbackSuccess");

    // Hide any existing banners
    if (errorBanner) errorBanner.style.display = "none";
    if (successBanner) successBanner.style.display = "none";

    // Validate — message is required
    if (!message) {
      if (errorBanner) errorBanner.style.display = "flex";
      document.getElementById("fb-msg")?.focus();
      return;
    }

    // Build Gmail compose URL
    const subject = encodeURIComponent(
      "[QistBook] " + (type || "Feedback") + (name ? " from " + name : ""),
    );

    const body = encodeURIComponent(
      "Name: " +
        (name || "Anonymous") +
        "\n" +
        "Reply Email: " +
        (email || "Not provided") +
        "\n" +
        "Message Type: " +
        (type || "General") +
        "\n\n" +
        "Message:\n" +
        message,
    );

    const gmailURL =
      "https://mail.google.com/mail/?view=cm" +
      "&to=yousafmanan123@gmail.com" +
      "&su=" +
      subject +
      "&body=" +
      body;

    window.open(gmailURL, "_blank");

    // Show success banner
    if (successBanner) {
      successBanner.style.display = "flex";
      setTimeout(() => {
        successBanner.style.display = "none";
      }, 6000);
    }

    // Reset form
    if (document.getElementById("fb-name"))
      document.getElementById("fb-name").value = "";
    if (document.getElementById("fb-email"))
      document.getElementById("fb-email").value = "";
    if (document.getElementById("fb-type"))
      document.getElementById("fb-type").value = "";
    if (fbMsgEl) {
      fbMsgEl.value = "";
      if (fbCharEl) fbCharEl.textContent = "0";
    }
  });
}
