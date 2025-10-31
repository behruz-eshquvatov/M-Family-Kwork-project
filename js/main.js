document.addEventListener("DOMContentLoaded", function () {
  // ===== BURGER MENU =====
  const burgerIcon = document.querySelector(".burger-icon");
  const searchIcon = document.querySelector(".search-icon");
  const menuOverlay = document.querySelector(".header-overlay");
  const searchOverlay = document.querySelector(".search-overlay");
  const searchClose = document.querySelector(".search-close");
  const body = document.body;

  // Burger menu functionality
  if (burgerIcon && menuOverlay) {
    burgerIcon.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!menuOverlay.classList.contains("active")) {
        // Open menu
        menuOverlay.classList.add("active");
        body.style.overflow = "hidden";

        // Change burger icon
        const burgerImg = burgerIcon.querySelector("img");
        if (burgerImg) {
          burgerImg.src = "./images/x-mark.svg";
        }

        // Hide search
        if (searchIcon) {
          searchIcon.style.opacity = "0";
          searchIcon.style.pointerEvents = "none";
        }
      } else {
        // Close menu
        menuOverlay.classList.remove("active");
        body.style.overflow = "auto";

        // Restore burger icon
        const burgerImg = burgerIcon.querySelector("img");
        if (burgerImg) {
          burgerImg.src = "./images/burger-icon.svg";
        }

        // Show search
        if (searchIcon) {
          searchIcon.style.opacity = "1";
          searchIcon.style.pointerEvents = "auto";
        }
      }
    });

    // Close menu when clicking overlay
    menuOverlay.addEventListener("click", function (e) {
      if (e.target === menuOverlay) {
        menuOverlay.classList.remove("active");
        body.style.overflow = "auto";

        const burgerImg = burgerIcon.querySelector("img");
        if (burgerImg) {
          burgerImg.src = "./images/burger-icon.svg";
        }

        if (searchIcon) {
          searchIcon.style.opacity = "1";
          searchIcon.style.pointerEvents = "auto";
        }
      }
    });

    // Close menu when clicking menu links
    document.querySelectorAll(".header-menu a").forEach((link) => {
      link.addEventListener("click", function () {
        menuOverlay.classList.remove("active");
        body.style.overflow = "auto";

        const burgerImg = burgerIcon.querySelector("img");
        if (burgerImg) {
          burgerImg.src = "./images/burger-icon.svg";
        }

        if (searchIcon) {
          searchIcon.style.opacity = "1";
          searchIcon.style.pointerEvents = "auto";
        }
      });
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOverlay.classList.contains("active")) {
        menuOverlay.classList.remove("active");
        body.style.overflow = "auto";

        const burgerImg = burgerIcon.querySelector("img");
        if (burgerImg) {
          burgerImg.src = "./images/burger-icon.svg";
        }

        if (searchIcon) {
          searchIcon.style.opacity = "1";
          searchIcon.style.pointerEvents = "auto";
        }
      }
    });
  }

  // ===== SEARCH OVERLAY =====
  if (searchIcon && searchOverlay) {
    searchIcon.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!searchOverlay.classList.contains("active")) {
        // Open search
        searchOverlay.classList.add("active");
        body.style.overflow = "hidden";

        // Change search icon
        const searchImg = searchIcon.querySelector("img");
        if (searchImg) {
          searchImg.src = "./images/x-mark.svg";
        }

        // Hide burger
        if (burgerIcon) {
          burgerIcon.style.opacity = "0";
          burgerIcon.style.pointerEvents = "none";
        }

        // Focus on input
        setTimeout(() => {
          document.querySelector(".search-input").focus();
        }, 600);
      } else {
        // Close search
        searchOverlay.classList.remove("active");
        body.style.overflow = "auto";

        // Restore search icon
        const searchImg = searchIcon.querySelector("img");
        if (searchImg) {
          searchImg.src = "./images/search-icon.svg";
        }

        // Show burger
        if (burgerIcon) {
          burgerIcon.style.opacity = "1";
          burgerIcon.style.pointerEvents = "auto";
        }
      }
    });

    // Close search when clicking close button
    if (searchClose) {
      searchClose.addEventListener("click", function () {
        searchOverlay.classList.remove("active");
        body.style.overflow = "auto";

        const searchImg = searchIcon.querySelector("img");
        if (searchImg) {
          searchImg.src = "./images/search-icon.svg";
        }

        if (burgerIcon) {
          burgerIcon.style.opacity = "1";
          burgerIcon.style.pointerEvents = "auto";
        }
      });
    }

    // Close search when clicking overlay
    searchOverlay.addEventListener("click", function (e) {
      if (e.target === searchOverlay) {
        searchOverlay.classList.remove("active");
        body.style.overflow = "auto";

        const searchImg = searchIcon.querySelector("img");
        if (searchImg) {
          searchImg.src = "./images/search-icon.svg";
        }

        if (burgerIcon) {
          burgerIcon.style.opacity = "1";
          burgerIcon.style.pointerEvents = "auto";
        }
      }
    });

    // Close search with Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchOverlay.classList.contains("active")) {
        searchOverlay.classList.remove("active");
        body.style.overflow = "auto";

        const searchImg = searchIcon.querySelector("img");
        if (searchImg) {
          searchImg.src = "./images/search-icon.svg";
        }

        if (burgerIcon) {
          burgerIcon.style.opacity = "1";
          burgerIcon.style.pointerEvents = "auto";
        }
      }
    });
  }

  // Prevent both overlays from being open at the same time
  function closeOtherOverlay(currentOverlay) {
    if (
      currentOverlay === menuOverlay &&
      searchOverlay.classList.contains("active")
    ) {
      searchOverlay.classList.remove("active");
      const searchImg = searchIcon.querySelector("img");
      if (searchImg) {
        searchImg.src = "./images/search-icon.svg";
      }
    } else if (
      currentOverlay === searchOverlay &&
      menuOverlay.classList.contains("active")
    ) {
      menuOverlay.classList.remove("active");
      const burgerImg = burgerIcon.querySelector("img");
      if (burgerImg) {
        burgerImg.src = "./images/burger-icon.svg";
      }
    }
  }

  if (burgerIcon && menuOverlay) {
    burgerIcon.addEventListener("click", function () {
      closeOtherOverlay(menuOverlay);
    });
  }

  if (searchIcon && searchOverlay) {
    searchIcon.addEventListener("click", function () {
      closeOtherOverlay(searchOverlay);
    });
  }
  // ===== LOADING SCREEN =====
  const loadingScreen = document.querySelector(".loading-screen");

  // Hide overflow immediately when loading starts
  document.body.style.overflow = "hidden";

  // Wait until everything is ready
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.add("fade-out");

        // Restore overflow after fade-out animation completes
        setTimeout(() => {
          document.body.style.overflow = "auto";
        }, 500);

        // Trigger hero text animations after loading disappears
        setTimeout(() => {
          document
            .querySelectorAll("[data-animate='slide-up']")
            .forEach((el) => {
              const delay = el.dataset.delay || 0;
              const inner = el.querySelector(".reveal-inner");
              if (inner) {
                inner.style.transitionDelay = `${delay}s`;
              }
              el.classList.add("is-visible");
            });
        }, 500);
      }
    }, 800);
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  function initScrollAnimations() {
    const scrollElements = document.querySelectorAll(".scroll-reveal");

    if (scrollElements.length === 0) {
    //   console.log("No scroll-reveal elements found");
      return;
    }

    // Check if element is in viewport
    const elementInView = (el, dividend = 1) => {
      const elementTop = el.getBoundingClientRect().top;
      return (
        elementTop <=
        (window.innerHeight || document.documentElement.clientHeight) / dividend
      );
    };

    // Display scroll element
    const displayScrollElement = (element) => {
      element.classList.add("is-visible");
    };

    // Handle scroll animation
    const handleScrollAnimation = () => {
      scrollElements.forEach((el) => {
        if (elementInView(el, 1.15)) {
          displayScrollElement(el);
        }
      });
    };

    // Initial check on load
    handleScrollAnimation();

    // Throttle scroll events for performance
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            handleScrollAnimation();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // Initialize scroll animations after a short delay to ensure DOM is ready
  setTimeout(() => {
    initScrollAnimations();
  }, 100);

  // ===== TEXT HIGHLIGHT ANIMATION =====
  const article = document.querySelector("[data-animate='highlight']");
  if (article) {
    const bolds = article.querySelectorAll("span");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            article.classList.add("is-visible");

            // staggered highlight of each <b>
            bolds.forEach((b, i) => {
              setTimeout(() => {
                b.classList.add("active");
              }, 800 + i * 800);
            });

            observer.unobserve(article);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(article);
  }

  // ===== IMPROVED SECTION ANIMATION OBSERVER =====
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Target all animated elements within the section
          const animatedEls = entry.target.querySelectorAll(
            "[data-animate='slide-up']"
          );
        //   console.log(
        //     `Found ${animatedEls.length} animated elements in section`
        //   );

          const baseDelay = 0.1;

          animatedEls.forEach((el, i) => {
            const delay = parseFloat(el.dataset.delay) || 0;

            // Add visible class to trigger animation
            el.classList.add("is-visible");

            // Set delays for inner elements
            const inners = el.querySelectorAll(".reveal-inner");
            inners.forEach((inner, j) => {
              inner.style.transitionDelay = `${
                delay + j * 0.15 + i * baseDelay
              }s`;
            });

            // console.log(`Animating element ${i} with delay ${delay}`);
          });

          sectionObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "-20% 0px -20% 0px", // More forgiving margins
      threshold: 0.1, // Lower threshold for better detection
    }
  );

  // Observe all sections including cycle
  document.querySelectorAll("section").forEach((section) => {
    // console.log(`Observing section: ${section.className}`);
    sectionObserver.observe(section);
  });
  // Also add a fallback to ensure cycle cards are visible
  setTimeout(() => {
    const cycleCards = document.querySelectorAll(
      '.cycle-card[data-animate="slide-up"]'
    );
    cycleCards.forEach((card) => {
      if (!card.classList.contains("is-visible")) {
        card.classList.add("is-visible");
        const inners = card.querySelectorAll(".reveal-inner");
        inners.forEach((inner) => {
          inner.style.transitionDelay = "0.3s";
        });
      }
    });
  }, 2000);
  // ===== HORIZONTAL SCROLL =====
  const initHorizontalScroll = (wrapper) => {
    if (!wrapper) return;

    // Disable ONLY for cycle section on mobile
    if (
      wrapper.classList.contains("cycle-cards-wrapper") &&
      window.innerWidth <= 600
    ) {
      return; // Skip initialization for cycle on mobile
    }

    let isScrolling = false,
      startX,
      scrollLeft;

    const startScroll = (clientX) => {
      isScrolling = true;
      wrapper.classList.add("scrolling");
      startX =
        clientX - wrapper.getBoundingClientRect().left + wrapper.scrollLeft;
      scrollLeft = wrapper.scrollLeft;
    };

    const endScroll = () => {
      isScrolling = false;
      wrapper.classList.remove("scrolling");
    };

    const moveScroll = (clientX) => {
      if (!isScrolling) return;
      const x =
        clientX - wrapper.getBoundingClientRect().left + wrapper.scrollLeft;
      const walk = (x - startX) * 2;
      wrapper.scrollLeft = scrollLeft - walk;
    };

    // Mouse handlers
    wrapper.addEventListener("mousedown", (e) => {
      e.preventDefault();
      startScroll(e.clientX);
    });

    wrapper.addEventListener("mouseleave", endScroll);
    wrapper.addEventListener("mouseup", endScroll);
    wrapper.addEventListener("mousemove", (e) => {
      if (!isScrolling) return;
      e.preventDefault();
      moveScroll(e.clientX);
    });

    // Touch handlers
    wrapper.addEventListener("touchstart", (e) => {
      startScroll(e.touches[0].clientX);
    });
    wrapper.addEventListener("touchend", endScroll);
    wrapper.addEventListener("touchcancel", endScroll);
    wrapper.addEventListener("touchmove", (e) => {
      if (!isScrolling) return;
      e.preventDefault();
      moveScroll(e.touches[0].clientX);
    });

    // Global handlers
    document.addEventListener("mouseup", endScroll);
    document.addEventListener("touchend", endScroll);
    document.addEventListener("touchcancel", endScroll);
  };

  // Initialize all horizontal scroll blocks
  const scrollBlocks = [
    ".projects-cards-wrapper",
    ".products-cards-wrapper",
    ".instagram-cards-wrapper",
    ".cycle-cards-wrapper",
  ];

  scrollBlocks.forEach((selector) => {
    const wrapper = document.querySelector(selector);
    if (wrapper) {
      initHorizontalScroll(wrapper);
    }
  });
  // ===== FORM VALIDATION =====
  const form = document.getElementById("contactForm");
  if (form) {
    const phoneInput = document.getElementById("phone");
    const phoneError = document.getElementById("phone-error");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[-\s0-9]*$/;
      const isValid = phonePattern.test(phoneInput.value.trim());

      if (!isValid) {
        phoneError.hidden = false;
        phoneInput.classList.add("input-error");
      } else {
        phoneError.hidden = true;
        phoneInput.classList.remove("input-error");
        // console.log("Form submitted successfully!");
      }
    });
  }

  // ===== CARDS PADDING =====
  const updateCardsPadding = () => {
    const cardsContainers = document.querySelectorAll(
      ".projects-cards, .products-cards, .instagram-cards"
    );

    cardsContainers.forEach((container) => {
      const containerMaxWidth = 1200;
      const screenWidth = window.innerWidth;

      let paddingValue;
      if (screenWidth > containerMaxWidth) {
        paddingValue = (screenWidth - containerMaxWidth) / 1.4;
      } else {
        paddingValue = screenWidth * 0.05;
      }

      paddingValue = Math.max(paddingValue, 20);

      container.style.paddingLeft = paddingValue + "px";

      let rightPadding = container.nextElementSibling;
      if (
        !rightPadding ||
        !rightPadding.classList.contains("cards-padding-right")
      ) {
        rightPadding = document.createElement("div");
        rightPadding.className = "cards-padding-right";
        container.parentNode.appendChild(rightPadding);
      }
      rightPadding.style.width = paddingValue + "px";
      rightPadding.style.flexShrink = "0";
    });
  };

  updateCardsPadding();
  window.addEventListener("resize", updateCardsPadding);

  // ===== FALLBACK LOADING =====
  setTimeout(() => {
    if (loadingScreen && !loadingScreen.classList.contains("fade-out")) {
      loadingScreen.classList.add("fade-out");
      document.body.style.overflow = "auto";

      initScrollAnimations();

      document.querySelectorAll("[data-animate='slide-up']").forEach((el) => {
        const delay = el.dataset.delay || 0;
        const inner = el.querySelector(".reveal-inner");
        if (inner) {
          inner.style.transitionDelay = `${delay}s`;
        }
        el.classList.add("is-visible");
      });
    }
  }, 3000);
});
