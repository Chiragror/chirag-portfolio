// ============================================================
// Portfolio Interactivity + Config Hydration (from details.js)
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  applyPortfolioDetails();
  setupNavigation();
  setupAboutToggle();
  setupProjectModal();
  setupContactForm();
});

function applyPortfolioDetails() {
  if (typeof PORTFOLIO_DETAILS === "undefined") return;
  const d = PORTFOLIO_DETAILS;

  if (d.pageTitle) document.title = d.pageTitle;

  const logo = document.getElementById("site-logo");
  if (logo) {
    logo.innerHTML = `${escapeHtml(d.firstName)} <span>${escapeHtml(d.lastName)}</span>`;
  }

  const heroName = document.getElementById("hero-name");
  if (heroName) heroName.textContent = d.heroName;

  const heroRole = document.getElementById("hero-role");
  if (heroRole) heroRole.textContent = d.role;

  const heroBio = document.getElementById("hero-bio");
  if (heroBio) heroBio.textContent = d.heroBio;

  const hireBtn = document.getElementById("hire-btn");
  if (hireBtn && d.hireButtonText) hireBtn.textContent = d.hireButtonText;

  const contactBtn = document.getElementById("contact-btn");
  if (contactBtn && d.contactButtonText) contactBtn.textContent = d.contactButtonText;

  if (d.profileImage) {
    const heroImg = document.getElementById("hero-img");
    const aboutImg = document.getElementById("about-img");
    if (heroImg) heroImg.src = d.profileImage;
    if (aboutImg) aboutImg.src = d.profileImage;
  }

  if (d.socials) {
    document.querySelectorAll("[data-social]").forEach((anchor) => {
      const key = anchor.getAttribute("data-social");
      if (d.socials[key]) {
        anchor.href = d.socials[key];
      }
    });
  }

  const aboutBio = document.getElementById("about-bio");
  if (aboutBio) aboutBio.textContent = d.aboutBio;

  const aboutExtra = document.getElementById("about-extra-bio");
  if (aboutExtra && d.aboutExtraBio) aboutExtra.textContent = d.aboutExtraBio;

  const servicesContainer = document.getElementById("services-container");
  if (servicesContainer && Array.isArray(d.services)) {
    servicesContainer.innerHTML = d.services
      .map(
        (service) => `
        <div class="service-box">
          <div class="service-info">
            <i class="${escapeHtml(service.icon)}"></i>
            <h4>${escapeHtml(service.title)}</h4>
            <p>${escapeHtml(service.description)}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  const projectsContainer = document.getElementById("projects-container");
  if (projectsContainer && Array.isArray(d.projects)) {
    projectsContainer.innerHTML = d.projects
      .map(
        (project, index) => `
        <div class="project-card" data-project-index="${index}">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.description)}</p>
          <a href="${escapeHtml(project.link || "#")}" class="btn project-btn" data-project-index="${index}">
            Review Project
          </a>
        </div>
      `
      )
      .join("");
  }

  const copyrightText = document.getElementById("copyright-text");
  if (copyrightText && d.copyrightName) {
    copyrightText.innerHTML = `&copy; ${escapeHtml(d.copyrightName)} | All Rights Reserved`;
  }
}

function setupNavigation() {
  const menuIcon = document.querySelector("#menu-icon");
  const navbar = document.querySelector(".navbar");
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("header nav a");

  if (menuIcon && navbar) {
    menuIcon.onclick = () => {
      menuIcon.classList.toggle("bx-x");
      navbar.classList.toggle("active");
    };
  }

  window.onscroll = () => {
    const top = window.scrollY;
    sections.forEach((sec) => {
      const offset = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (top >= offset && top < offset + height) {
        navLinks.forEach((links) => {
          links.classList.remove("active");
          const matching = document.querySelector(`header nav a[href*="${id}"]`);
          if (matching) matching.classList.add("active");
        });
      }
    });

    if (menuIcon && navbar) {
      menuIcon.classList.remove("bx-x");
      navbar.classList.remove("active");
    }
  };
}

function setupAboutToggle() {
  const btn = document.getElementById("read-more-btn");
  const extra = document.getElementById("about-extra-bio");
  if (!btn || !extra) return;

  btn.addEventListener("click", () => {
    const isHidden = extra.classList.toggle("hidden");
    btn.textContent = isHidden ? "Read More" : "Read Less";
  });
}

function setupProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalLink = document.getElementById("modal-link");
  const container = document.getElementById("projects-container");

  if (!modal || !container) return;

  container.addEventListener("click", (e) => {
    const trigger = e.target.closest(".project-btn, .project-card");
    if (!trigger) return;

    const index = Number(trigger.getAttribute("data-project-index"));
    if (
      typeof PORTFOLIO_DETAILS === "undefined" ||
      !Array.isArray(PORTFOLIO_DETAILS.projects) ||
      Number.isNaN(index)
    ) {
      return;
    }

    const project = PORTFOLIO_DETAILS.projects[index];
    if (!project) return;

    e.preventDefault();
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    if (project.link && project.link !== "#") {
      modalLink.href = project.link;
      modalLink.style.display = "inline-block";
    } else {
      modalLink.style.display = "none";
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const targetEmail =
      typeof PORTFOLIO_DETAILS !== "undefined" && PORTFOLIO_DETAILS.contactEmail
        ? PORTFOLIO_DETAILS.contactEmail
        : "";

    if (targetEmail && targetEmail !== "chirag@example.com") {
      const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`;
      window.location.href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    }

    statusEl.textContent = `Thanks, ${name}! Your message has been prepared.`;
    form.reset();
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
