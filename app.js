// ============================================
// TASBIHA ZAMAN — PORTFOLIO
// app.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav (checkbox-driven) ---------- */
  const navCheck = document.getElementById("navCheck");
  const navLinks = document.getElementById("navLinks");

  if (navCheck && navLinks) {
    // Close the mobile menu after tapping a link
    navLinks.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", () => {
        navCheck.checked = false;
      });
    });
  }

  /* ---------- Shrink nav background on scroll ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (window.scrollY > 20) {
      nav.style.boxShadow = "0 10px 30px -20px rgba(0,0,0,.6)";
    } else {
      nav.style.boxShadow = "none";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Hero skill tags: tap/click to highlight ---------- */
  const heroTags = document.getElementById("heroTags");
  if (heroTags) {
    heroTags.querySelectorAll("li").forEach((tag) => {
      tag.addEventListener("click", () => {
        tag.classList.toggle("is-active");
      });
      // keyboard accessible (tags are tabindex="0")
      tag.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          tag.classList.toggle("is-active");
        }
      });
    });
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealTargets = document.querySelectorAll(
    ".section__head, .about__lead, .fact, .skill-card, .cert-card, .project-card, .connect-card, .contact-form"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealTargets.forEach((el) => observer.observe(el));

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav__link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.style.color = a.getAttribute("href") === `#${id}` ? "var(--text-light)" : "";
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form && status) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.textContent = "";
      status.className = "contact-form__status";

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill in every field before sending.";
        status.classList.add("is-error");
        return;
      }

      const submitBtn = form.querySelector(".contact-form__submit");
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      const actionUrl = form.getAttribute("action") || "";
      const isConfigured = actionUrl && !actionUrl.includes("your-form-id");

      try {
        if (isConfigured) {
          // Real endpoint configured (e.g. Formspree) — send it for real.
          const response = await fetch(actionUrl, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new FormData(form),
          });
          if (!response.ok) throw new Error("Request failed");
        } else {
          // No email service connected yet — simulate so the form still
          // feels complete during development/preview.
          await new Promise((resolve) => setTimeout(resolve, 700));
        }

        status.textContent = `Thanks, ${name}! Your message has been sent — I'll get back to you soon.`;
        status.classList.add("is-success");
        form.reset();
      } catch (err) {
        status.textContent = "Something went wrong — please try again, or email me directly.";
        status.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      }
    });
  }

});