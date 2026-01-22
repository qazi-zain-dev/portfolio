emailjs.init("mLatVGnFBlEqzqMlQ");
      // Set current year in footer
      document.getElementById("current-year").textContent =
        new Date().getFullYear();

      // Mobile menu toggle
      const mobileMenuButton = document.getElementById("mobile-menu-button");
      const mobileMenu = document.getElementById("mobile-menu");

      mobileMenuButton.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
        const icon = mobileMenuButton.querySelector("i");
        if (mobileMenu.classList.contains("open")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-times");
          mobileMenuButton.classList.add("text-indigo-600");
        } else {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
          mobileMenuButton.classList.remove("text-indigo-600");
        }
      });

      // Smooth scrolling for navigation links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();

          // Close mobile menu if open
          if (mobileMenu.classList.contains("open")) {
            mobileMenu.classList.remove("open");
            const icon = mobileMenuButton.querySelector("i");
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
            mobileMenuButton.classList.remove("text-indigo-600");
          }

          const targetId = this.getAttribute("href");
          if (targetId === "#") return;

          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });
          }
        });
      });

      // Animate skill bars on scroll
      function animateSkillBars() {
        const skillBars = document.querySelectorAll(".skill-level");
        skillBars.forEach((bar) => {
          const level = bar.getAttribute("data-level");
          bar.style.width = "0%";

          // Use setTimeout to trigger animation after a small delay
          setTimeout(() => {
            bar.style.width = level + "%";
          }, 500);
        });
      }

      // Animate project cards on scroll
      function animateProjectCards() {
        const projectCards = document.querySelectorAll(".project-card.hidden");

        projectCards.forEach((card, index) => {
          const cardPosition = card.getBoundingClientRect().top;
          const screenPosition = window.innerHeight / 1.2;

          if (cardPosition < screenPosition) {
            // Stagger animation for multiple cards
            setTimeout(() => {
              card.classList.remove("hidden");
              card.classList.add("visible");
            }, index * 150);
          }
        });
      }

      // Contact form submission
      const contactForm = document.getElementById("contact-form");
      const formMessage = document.getElementById("form-message");

      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs
          .sendForm("service_k6kgoap", "template_3dsgafr", this)
          .then(() => alert("Message sent"))
          .catch((err) => console.error(err));
      });

      // Initialize animations on page load
      document.addEventListener("DOMContentLoaded", () => {
        // Animate skill bars after a short delay
        setTimeout(animateSkillBars, 800);

        // Check for project cards animation on load
        setTimeout(animateProjectCards, 500);

        // Add hover effect to contact info items
        const contactItems = document.querySelectorAll(".flex.items-start");
        contactItems.forEach((item) => {
          item.addEventListener("mouseenter", function () {
            const icon = this.querySelector(".w-12");
            if (icon) icon.style.transform = "scale(1.1)";
          });
          item.addEventListener("mouseleave", function () {
            const icon = this.querySelector(".w-12");
            if (icon) icon.style.transform = "scale(1)";
          });
        });
      });

      // Animate project cards on scroll
      window.addEventListener("scroll", animateProjectCards);

      // Add scroll effect to header
      window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        if (window.scrollY > 100) {
          header.classList.add("shadow-lg");
          header.style.backdropFilter = "blur(10px)";
        } else {
          header.classList.remove("shadow-lg");
          header.style.backdropFilter = "blur(0px)";
        }
      });

      // Add typing effect to hero text
      const heroText = document.querySelector("#home h1");
      const originalText = heroText.innerHTML;

      // Create a simple typing animation on page load
      setTimeout(() => {
        heroText.style.opacity = "0";
        heroText.innerHTML = "";

        let i = 0;
        const typeWriter = () => {
          if (i < originalText.length) {
            heroText.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
          } else {
            heroText.style.opacity = "1";
          }
        };

        typeWriter();
      }, 300);