// EmailJS init (library loaded before this script)
if (window.emailjs) {
  emailjs.init("mLatVGnFBlEqzqMlQ");
}

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* --------------------------------------------------------------
   Footer year
   -------------------------------------------------------------- */
const yearEl = document.getElementById("current-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* --------------------------------------------------------------
   Mobile menu
   -------------------------------------------------------------- */
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

function closeMobileMenu() {
  if (!mobileMenu || !mobileMenu.classList.contains("open")) return;
  mobileMenu.classList.remove("open");
  const icon = mobileMenuButton.querySelector("i");
  if (icon) {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
  mobileMenuButton.classList.remove("text-indigo-600");
  mobileMenuButton.setAttribute("aria-expanded", "false");
}

if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.setAttribute("aria-controls", "mobile-menu");

  mobileMenuButton.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    const icon = mobileMenuButton.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-times", isOpen);
    }
    mobileMenuButton.classList.toggle("text-indigo-600", isOpen);
    mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

/* --------------------------------------------------------------
   Smooth anchor scrolling (header offset handled via CSS
   scroll-margin-top; closes the mobile menu after navigating)
   -------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    e.preventDefault();
    closeMobileMenu();
    targetElement.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  });
});

/* --------------------------------------------------------------
   Scroll reveal (IntersectionObserver) with staggered delays
   -------------------------------------------------------------- */
const revealEls = document.querySelectorAll(".reveal");

// Pre-compute a per-sibling stagger so grids cascade nicely.
revealEls.forEach((el) => {
  const parent = el.parentElement;
  if (!parent) return;
  const siblings = Array.from(parent.children).filter((child) =>
    child.classList.contains("reveal")
  );
  const index = siblings.indexOf(el);
  el.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 90}ms`);
});

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("in-view"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // Fallback: if the observer somehow misses elements already on screen,
  // reveal just those (never prematurely reveals off-screen sections).
  window.setTimeout(() => {
    document.querySelectorAll(".reveal:not(.in-view)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("in-view");
      }
    });
  }, 2500);
}

/* --------------------------------------------------------------
   Skill bars animate in when scrolled into view
   -------------------------------------------------------------- */
function fillSkillBars(container) {
  container.querySelectorAll(".skill-level").forEach((bar) => {
    const level = bar.getAttribute("data-level") || "0";
    bar.style.width = `${level}%`;
  });
}

const skillBars = document.querySelectorAll(".skill-level");
if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  skillBars.forEach((bar) => {
    bar.style.width = `${bar.getAttribute("data-level") || 0}%`;
  });
} else {
  skillBars.forEach((bar) => (bar.style.width = "0%"));

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        fillSkillBars(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll(".skill-bar").forEach((bar) => {
    skillObserver.observe(bar);
  });
}

/* --------------------------------------------------------------
   Header shadow on scroll + scroll progress bar
   -------------------------------------------------------------- */
const header = document.querySelector("header");
const progressBar = document.querySelector(".scroll-progress");

function onScroll() {
  if (header) {
    header.classList.toggle("shadow-lg", window.scrollY > 40);
  }
  if (progressBar) {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* --------------------------------------------------------------
   Active navigation link based on visible section
   -------------------------------------------------------------- */
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

if (navLinks.length && sections.length && "IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => navObserver.observe(section));
}

/* --------------------------------------------------------------
   Contact form (EmailJS + mailto fallback)
   -------------------------------------------------------------- */
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalLabel = submitButton ? submitButton.innerHTML : "";
    const name = (contactForm.querySelector('[name="name"]')?.value || "").trim();
    const email = (contactForm.querySelector('[name="email"]')?.value || "").trim();
    const subject = (contactForm.querySelector('[name="subject"]')?.value || "").trim();
    const message = (contactForm.querySelector('[name="message"]')?.value || "").trim();
    const fromName = contactForm.querySelector('#cf-from-name');
    const replyTo = contactForm.querySelector('#cf-reply-to');
    if (fromName) fromName.value = name;
    if (replyTo) replyTo.value = email;

    const showMessage = (html, type) => {
      if (!formMessage) return;
      formMessage.innerHTML = html;
      formMessage.classList.remove("hidden");
      const color = type === "success" ? "text-green-600" : type === "warn" ? "text-amber-600" : "text-red-500";
      formMessage.className = `mt-4 text-center font-medium ${color}`;
    };

    const mailtoHref = () => {
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      return `mailto:qazizainulabaidin@gmail.com?subject=${encodeURIComponent(subject || "Portfolio Inquiry")}&body=${encodeURIComponent(body)}`;
    };

    if (!name || !email || !subject || !message) {
      showMessage("Please fill in all fields.", "error");
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
    }

    const params = {
      name,
      email,
      subject,
      message,
      from_name: name,
      from_email: email,
      reply_to: email,
      to_name: "Qazi Zain",
    };

    try {
      if (!window.emailjs) throw new Error("EmailJS unavailable");

      let sent = false;
      if (typeof emailjs.send === "function") {
        try {
          await emailjs.send("service_k6kgoap", "template_3dsgafr", params);
          sent = true;
        } catch (err1) {
          console.warn("emailjs.send failed, trying sendForm", err1);
        }
      }
      if (!sent && typeof emailjs.sendForm === "function") {
        await emailjs.sendForm("service_k6kgoap", "template_3dsgafr", contactForm);
        sent = true;
      }
      if (!sent) throw new Error("No EmailJS send method available");

      showMessage("Thanks! Your message has been sent.", "success");
      contactForm.reset();
    } catch (err) {
      console.error("Contact form error:", err);
      const detail = (err && (err.text || err.message)) ? String(err.text || err.message) : "Unknown error";
      const href = mailtoHref();
      showMessage(
        `Direct send failed (${detail}). <a href="${href}" class="underline text-indigo-600">Click here to send via your email app</a>.`,
        "warn"
      );
      window.location.href = href;
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalLabel;
      }
    }
  });
}
