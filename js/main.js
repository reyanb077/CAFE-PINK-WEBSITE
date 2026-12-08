/* ==========================================================================
   Cafe Pink — Vanilla JavaScript Interactions & Scroll Choreography
   Zero external dependencies or framework runtime
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Floating Header Scrolled State ------------------------------------- */
  const floatingNav = document.getElementById("floating-nav");
  if (floatingNav) {
    const onScrollNav = () => {
      floatingNav.classList.toggle("is-scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScrollNav, { passive: true });
    onScrollNav();
  }

  /* 2. Hero Background Crossfade Slideshow -------------------------------- */
  const slideshow = document.querySelector("[data-hero-slideshow]");
  if (slideshow) {
    const slides = Array.from(slideshow.querySelectorAll(".hero__slide"));
    if (slides.length > 1) {
      let currentSlide = 0;
      window.setInterval(() => {
        slides[currentSlide].classList.remove("is-active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("is-active");
      }, 5000);
    }
  }

  /* 3. Hero Animated Flip Headline ---------------------------------------- */
  const flipGroups = Array.from(document.querySelectorAll("[data-flip-group]"));
  if (flipGroups.length > 0 && !prefersReducedMotion) {
    let flipIndex = 0;
    window.setInterval(() => {
      const nextIndex = flipIndex === 0 ? 1 : 0;
      flipGroups.forEach((group) => {
        const words = Array.from(group.querySelectorAll(".flip-word"));
        if (words.length < 2) return;
        const activeWord = words[flipIndex];
        const nextWord = words[nextIndex];

        activeWord.classList.remove("is-active");
        activeWord.classList.add("is-exit");
        window.setTimeout(() => {
          activeWord.classList.remove("is-exit");
        }, 620);

        nextWord.classList.remove("is-exit");
        nextWord.classList.add("is-active");
      });
      flipIndex = nextIndex;
    }, 2500);
  }

  /* 4. Concept Sticky Storytelling + Remote Scroll ------------------------ */
  const chapters = Array.from(document.querySelectorAll("[data-chapter-index]"));
  const remoteBtns = Array.from(document.querySelectorAll("[data-scroll-target]"));
  const stickyPhotos = Array.from(document.querySelectorAll("[data-chapter-photo]"));
  const captionEl = document.querySelector("[data-chapter-caption]");

  const chapterCaptions = [
    "01 · Parisian toile salon & pink rattan courtyard at Building 21",
    "02 · Tiered pink hummus mezze, penne pasta & signature sliders",
    "03 · Open-air pink rattan terrace overlooking Hauz Khas Lake"
  ];

  function activateChapter(index) {
    remoteBtns.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
    });
    stickyPhotos.forEach((img, i) => {
      img.classList.toggle("is-active", i === index);
    });
    if (captionEl && chapterCaptions[index]) {
      captionEl.textContent = chapterCaptions[index];
    }
  }

  if (chapters.length > 0) {
    remoteBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.scrollTarget || "");
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
          activateChapter(idx);
        }
      });
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.getAttribute("data-chapter-index") || 0);
              activateChapter(idx);
            }
          });
        },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0.1 }
      );
      chapters.forEach((ch) => observer.observe(ch));
    }
  }

  /* 5. Scroll-Driven Parallax: Marquee Rows & Botanical Stickers ---------- */
  const marqueeContainer = document.querySelector("[data-marquee-container]");
  const marqueeTracks = marqueeContainer ? Array.from(marqueeContainer.querySelectorAll(".marquee-track")) : [];
  const stickers = Array.from(document.querySelectorAll("[data-parallax-sticker]"));

  if ((marqueeTracks.length > 0 || stickers.length > 0) && !prefersReducedMotion) {
    let ticking = false;
    const updateScrollMotion = () => {
      ticking = false;

      if (marqueeContainer) {
        const rect = marqueeContainer.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const clamped = Math.max(-0.5, Math.min(1.5, progress));
        marqueeTracks.forEach((track) => {
          const dir = Number(track.getAttribute("data-marquee-dir") || 1);
          const shift = (clamped - 0.5) * 180 * dir;
          track.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        });
      }

      stickers.forEach((sticker) => {
        const dir = Number(sticker.getAttribute("data-parallax-sticker") || 1);
        const rect = sticker.getBoundingClientRect();
        const centerOffset = (rect.top - window.innerHeight * 0.5) * 0.08;
        const rot = centerOffset * 0.35 * dir;
        sticker.style.transform = `translate3d(0, ${(centerOffset * -0.5).toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScrollMotion);
        }
      },
      { passive: true }
    );
    updateScrollMotion();
  }

  /* 6. Expanding Content Cards (Location & Hours) ------------------------- */
  const expWrapper = document.querySelector("[data-expanding-cards]");
  if (expWrapper) {
    const cards = Array.from(expWrapper.querySelectorAll(".exp-card"));
    const selectCard = (targetCard) => {
      cards.forEach((card) => {
        const isSelected = card === targetCard;
        card.classList.toggle("is-active", isSelected);
        card.setAttribute("aria-expanded", String(isSelected));
      });
    };

    cards.forEach((card) => {
      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) return;
        selectCard(card);
      });
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          if (event.target.closest("a")) return;
          event.preventDefault();
          selectCard(card);
        }
      });
    });
  }

  /* 7. Venue 2-Up Photo Carousel + Lightbox ------------------------------- */
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const track = carousel.querySelector("[data-carousel-track]");
    const slides = track ? Array.from(track.querySelectorAll(".venue-slide")) : [];
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    let slideOffset = 0;

    const getVisibleCount = () => (window.innerWidth <= 1024 ? 1 : 2);

    const renderCarousel = () => {
      if (!track || slides.length === 0) return;
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, slides.length - visible);
      if (slideOffset > maxIndex) slideOffset = 0;
      if (slideOffset < 0) slideOffset = maxIndex;

      const slideWidth = slides[0].getBoundingClientRect().width;
      const gap = 20;
      track.style.transform = `translate3d(-${slideOffset * (slideWidth + gap)}px, 0, 0)`;
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        slideOffset -= 1;
        renderCarousel();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        slideOffset += 1;
        renderCarousel();
      });
    }

    window.addEventListener("resize", renderCarousel);
    renderCarousel();

    let autoplayTimer = window.setInterval(() => {
      slideOffset += 1;
      renderCarousel();
    }, 5000);

    carousel.addEventListener("mouseenter", () => window.clearInterval(autoplayTimer));
    carousel.addEventListener("mouseleave", () => {
      autoplayTimer = window.setInterval(() => {
        slideOffset += 1;
        renderCarousel();
      }, 5000);
    });

    // Lightbox modal
    const lightbox = document.getElementById("venue-lightbox");
    const lightboxImg = lightbox ? lightbox.querySelector("[data-lightbox-img]") : null;
    const lightboxTitle = lightbox ? lightbox.querySelector("[data-lightbox-title]") : null;
    const lightboxClose = lightbox ? lightbox.querySelector("[data-lightbox-close]") : null;

    const closeLightbox = () => {
      if (lightbox) lightbox.classList.remove("is-open");
    };

    slides.forEach((slide) => {
      slide.addEventListener("click", () => {
        if (!lightbox || !lightboxImg || !lightboxTitle) return;
        lightboxImg.src = slide.getAttribute("data-lightbox-src") || "";
        lightboxImg.alt = slide.querySelector("img")?.alt || "Cafe Pink Hauz Khas";
        lightboxTitle.textContent = slide.getAttribute("data-lightbox-caption") || "";
        lightbox.classList.add("is-open");
      });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeLightbox();
      });
    }
  }

  /* 8. FAQ Single-Open Accordion ------------------------------------------ */
  const accordions = Array.from(document.querySelectorAll("[data-faq-accordion]"));
  accordions.forEach((accordion) => {
    const items = Array.from(accordion.querySelectorAll(".faq-item"));
    items.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  });

  /* 9. Multi-Step Contact / Reservation Form ------------------------------ */
  const contactForm = document.getElementById("contact-multistep-form");
  if (contactForm) {
    const step1 = contactForm.querySelector('[data-form-step="1"]');
    const step2 = contactForm.querySelector('[data-form-step="2"]');
    const badge1 = document.querySelector('[data-step-badge="1"]');
    const badge2 = document.querySelector('[data-step-badge="2"]');
    const err1 = contactForm.querySelector('[data-form-error="1"]');
    const err2 = contactForm.querySelector('[data-form-error="2"]');
    const nextBtn = contactForm.querySelector("[data-next-step]");
    const prevBtn = contactForm.querySelector("[data-prev-step]");
    const successBox = document.getElementById("form-success");
    const successName = successBox ? successBox.querySelector("[data-success-name]") : null;
    const resetBtn = successBox ? successBox.querySelector("[data-reset-form]") : null;

    const goToStep = (num) => {
      if (!step1 || !step2) return;
      step1.classList.toggle("is-active", num === 1);
      step2.classList.toggle("is-active", num === 2);
      if (badge1) {
        badge1.classList.toggle("is-active", num === 1);
        badge1.classList.toggle("is-done", num === 2);
      }
      if (badge2) {
        badge2.classList.toggle("is-active", num === 2);
      }
    };

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const firstName = contactForm.querySelector('[name="firstName"]')?.value.trim() || "";
        const phone = contactForm.querySelector('[name="phone"]')?.value.trim() || "";
        const email = contactForm.querySelector('[name="email"]')?.value.trim() || "";
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!firstName || phone.length < 7 || !emailValid) {
          if (err1) err1.textContent = "Please enter your first name, a valid phone number, and a valid email address.";
          return;
        }
        if (err1) err1.textContent = "";
        goToStep(2);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (err2) err2.textContent = "";
        goToStep(1);
      });
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = contactForm.querySelector('[name="message"]')?.value.trim() || "";
      if (message.length < 4) {
        if (err2) err2.textContent = "Please add a short note with your preferred date or question.";
        return;
      }
      if (err2) err2.textContent = "";

      const firstName = contactForm.querySelector('[name="firstName"]')?.value.trim() || "Guest";
      if (successName) successName.textContent = firstName;

      const text = Array.from(new FormData(contactForm)).map(([k, v]) => k + ": " + v).join("\n");
      const url = "https://wa.me/919667735763?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener");
      if (successBox) {
        const p = successBox.querySelector("p");
        p.innerHTML = 'Your request is not sent until you press send in WhatsApp. <a target="_blank" rel="noopener">Open WhatsApp</a> or call +91 96677 35763.';
        p.querySelector("a").href = url;
      }

      contactForm.style.display = "none";
      if (successBox) successBox.classList.add("is-visible");
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        contactForm.reset();
        goToStep(1);
        contactForm.style.display = "block";
        if (successBox) successBox.classList.remove("is-visible");
      });
    }
  }
})();
