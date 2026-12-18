// ============================================================
// Portfolio Interactivity + Config Hydration (from details.js)
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  applyPortfolioDetails();
  setupRoleRotator();
  setupNavigation();
  setupAboutToggle();
  setupProjectFilters();
  setupProjectModal();
  setupCopyEmail();
  setupContactForm();
  setupScrollReveal();
});

function applyPortfolioDetails() {
  if (typeof PORTFOLIO_DETAILS === "undefined") return;
  const d = PORTFOLIO_DETAILS;

  if (d.pageTitle) document.title = d.pageTitle;

  const logo = document.getElementById("site-logo");
  if (logo) {
    logo.innerHTML = `${escapeHtml(d.firstName)} <span class="gradient-text">${escapeHtml(d.lastName)}</span>`;
  }

  const badge = document.getElementById("availability-badge");
  if (badge && d.availabilityBadge) badge.textContent = d.availabilityBadge;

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

  const metricsEl = document.getElementById("hero-metrics");
  if (metricsEl && Array.isArray(d.heroMetrics)) {
    metricsEl.innerHTML = d.heroMetrics
      .map(
        (m) => `
        <div class="metric-card">
          <span class="metric-value">${escapeHtml(m.value)}</span>
          <span class="metric-label">${escapeHtml(m.label)}</span>
        </div>
      `
      )
      .join("");
  }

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

  renderSkills(d.skills);
  renderTimeline(d.experience, d.education);
  renderAwards(d.awards);

  const servicesContainer = document.getElementById("services-container");
  if (servicesContainer && Array.isArray(d.services)) {
    servicesContainer.innerHTML = d.services
      .map(
        (service) => `
        <div class="service-box reveal">
          <div class="service-info">
            <div>
              <i class="${escapeHtml(service.icon)}"></i>
              <h4>${escapeHtml(service.title)}</h4>
              <p>${escapeHtml(service.description)}</p>
            </div>
            ${
              Array.isArray(service.tags)
                ? `<div class="service-tags">${service.tags
                    .map((t) => `<span class="service-tag">${escapeHtml(t)}</span>`)
                    .join("")}</div>`
                : ""
            }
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
        <div class="project-card reveal" data-project-index="${index}" data-category="${escapeHtml(
          project.category || "all"
        )}">
          ${renderProjectPreview(project)}
          <div class="project-meta-row">
            <span class="project-category">${escapeHtml(project.categoryLabel || "")}</span>
            ${
              project.metric
                ? `<span class="project-metric">${escapeHtml(project.metric)}</span>`
                : ""
            }
          </div>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.description)}</p>
          ${
            Array.isArray(project.stack)
              ? `<div class="project-stack">${project.stack
                  .map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`)
                  .join("")}</div>`
              : ""
          }
          <a href="${escapeHtml(project.link || "#")}" class="btn project-btn" data-project-index="${index}">
            Case Study
          </a>
        </div>
      `
      )
      .join("");
  }

  const directEmail = document.getElementById("direct-email");
  if (directEmail && d.contactEmail) {
    directEmail.href = `mailto:${d.contactEmail}`;
    directEmail.innerHTML = `<i class="bx bx-envelope"></i> ${escapeHtml(d.contactEmail)}`;
  }

  const directPhone = document.getElementById("direct-phone");
  if (directPhone && d.contactPhone) {
    const telHref = `tel:${d.contactPhone.replace(/[^+\d]/g, "")}`;
    directPhone.href = telHref;
    directPhone.innerHTML = `<i class="bx bx-phone"></i> ${escapeHtml(d.contactPhone)}`;
  }

  const directLocation = document.getElementById("direct-location");
  if (directLocation && d.location) {
    directLocation.innerHTML = `<i class="bx bx-map"></i> ${escapeHtml(d.location)}`;
  }

  const copyrightText = document.getElementById("copyright-text");
  if (copyrightText && d.copyrightName) {
    copyrightText.innerHTML = `&copy; ${escapeHtml(d.copyrightName)} | All Rights Reserved`;
  }
}

function renderProjectPreview(project) {
  const type = project.previewType || "crm";
  const topbar = `
    <div class="ui-topbar">
      <span class="ui-dots"><i></i><i></i><i></i></span>
      <span class="ui-badge">${escapeHtml(project.categoryLabel || "System")}</span>
    </div>
  `;

  if (type === "crm") {
    return `
      <div class="project-preview">
        ${topbar}
        <div class="ui-body">
          <div class="ui-kpi-row">
            <div class="ui-kpi"><strong>-20%</strong><small>Network</small></div>
            <div class="ui-kpi"><strong>+15%</strong><small>DB Speed</small></div>
            <div class="ui-kpi"><strong>+25%</strong><small>Engagement</small></div>
          </div>
          <div class="ui-bars">
            <span style="height: 45%"></span>
            <span style="height: 70%"></span>
            <span style="height: 55%"></span>
            <span style="height: 90%"></span>
            <span style="height: 78%"></span>
            <span style="height: 100%"></span>
          </div>
        </div>
      </div>
    `;
  }

  if (type === "pdf") {
    return `
      <div class="project-preview">
        ${topbar}
        <div class="ui-body">
          <div class="ui-toolbar">
            <span class="ui-chip active">Compress</span>
            <span class="ui-chip">Merge PDF</span>
            <span class="ui-chip">Edit Fields</span>
          </div>
          <div class="ui-doc-box">
            <div class="ui-doc-lines">
              <div class="ui-line accent"></div>
              <div class="ui-line"></div>
              <div class="ui-line" style="width: 82%"></div>
            </div>
            <span class="ui-badge">-30% Errors</span>
          </div>
        </div>
      </div>
    `;
  }

  if (type === "bots") {
    return `
      <div class="project-preview">
        ${topbar}
        <div class="ui-body">
          <div class="ui-toolbar">
            <span class="ui-chip active">Linux</span>
            <span class="ui-chip active">Windows</span>
            <span class="ui-chip active">macOS</span>
          </div>
          <div class="ui-terminal">
            <div><span class="ok">[OK]</span> Murdoch Admissions Bot Ready</div>
            <div><span class="ok">[OK]</span> Insurance Sync • Status: Online</div>
            <div><span class="warn">[METRIC]</span> Manual Time -40%</div>
          </div>
        </div>
      </div>
    `;
  }

  if (type === "pipeline") {
    return `
      <div class="project-preview">
        ${topbar}
        <div class="ui-body">
          <div class="ui-flow">
            <div class="ui-node">Database</div>
            <i class="bx bx-right-arrow-alt ui-arrow"></i>
            <div class="ui-node">Encrypted Stream</div>
            <i class="bx bx-right-arrow-alt ui-arrow"></i>
            <div class="ui-node">Target App</div>
          </div>
          <div class="ui-toolbar">
            <span class="ui-chip active">Zero Local Disk</span>
            <span class="ui-chip">Auto-Retry</span>
            <span class="ui-chip">+35% Reliable</span>
          </div>
        </div>
      </div>
    `;
  }

  if (type === "verify") {
    return `
      <div class="project-preview">
        ${topbar}
        <div class="ui-body">
          <div class="ui-doc-box">
            <div class="ui-doc-lines">
              <div class="ui-line accent"></div>
              <div class="ui-line" style="width: 90%"></div>
              <div class="ui-line" style="width: 58%"></div>
            </div>
            <span class="ui-badge">DigiLocker Verified</span>
          </div>
          <div class="ui-toolbar">
            <span class="ui-chip active">AI Authenticity</span>
            <span class="ui-chip">HTML Extract</span>
            <span class="ui-chip">+35% Accuracy</span>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="project-preview">
      ${topbar}
      <div class="ui-body">
        <div class="ui-kpi-row">
          <div class="ui-kpi"><strong>Gaze</strong><small>Tracked</small></div>
          <div class="ui-kpi"><strong>Audio</strong><small>Monitored</small></div>
          <div class="ui-kpi"><strong>Face</strong><small>Verified</small></div>
        </div>
        <div class="ui-toolbar">
          <span class="ui-chip active">Sentiment Analysis</span>
          <span class="ui-chip">Proctored Session</span>
        </div>
      </div>
    </div>
  `;
}

function renderSkills(skills) {
  if (!skills) return;
  const map = [
    ["skills-languages", skills.languages],
    ["skills-frontend", skills.frontend],
    ["skills-backend", skills.backend],
    ["skills-data", skills.dataAndTools]
  ];

  map.forEach(([id, items]) => {
    const el = document.getElementById(id);
    if (el && Array.isArray(items)) {
      el.innerHTML = items
        .map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`)
        .join("");
    }
  });
}

function renderTimeline(experience, education) {
  const expEl = document.getElementById("experience-list");
  if (expEl && Array.isArray(experience)) {
    expEl.innerHTML = experience
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="timeline-header">
            <h4>${escapeHtml(item.role)}</h4>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <p class="timeline-sub">${escapeHtml(item.company)}</p>
          ${item.summary ? `<p class="timeline-desc">${escapeHtml(item.summary)}</p>` : ""}
        </div>
      `
      )
      .join("");
  }

  const eduEl = document.getElementById("education-list");
  if (eduEl && Array.isArray(education)) {
    eduEl.innerHTML = education
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="timeline-header">
            <h4>${escapeHtml(item.degree)}</h4>
            <span class="timeline-period">${escapeHtml(item.period)}${
          item.score ? ` &bull; ${escapeHtml(item.score)}` : ""
        }</span>
          </div>
          <p class="timeline-sub">${escapeHtml(item.institution)}</p>
          ${
            Array.isArray(item.coursework)
              ? `<div class="coursework-tags">${item.coursework
                  .map((cw) => `<span class="coursework-chip">${escapeHtml(cw)}</span>`)
                  .join("")}</div>`
              : ""
          }
        </div>
      `
      )
      .join("");
  }
}

function renderAwards(awards) {
  const awardsEl = document.getElementById("awards-list");
  if (awardsEl && Array.isArray(awards)) {
    awardsEl.innerHTML = awards
      .map(
        (award) => `
        <div class="award-item">
          <i class="${escapeHtml(award.icon || "bx bx-award")}"></i>
          <div>
            <h4>${escapeHtml(award.title)}</h4>
            <p>${escapeHtml(award.issuer)}</p>
          </div>
        </div>
      `
      )
      .join("");
  }
}

function setupRoleRotator() {
  const roleEl = document.getElementById("hero-role");
  if (
    !roleEl ||
    typeof PORTFOLIO_DETAILS === "undefined" ||
    !Array.isArray(PORTFOLIO_DETAILS.rolesList) ||
    PORTFOLIO_DETAILS.rolesList.length < 2
  ) {
    return;
  }

  const roles = PORTFOLIO_DETAILS.rolesList;
  let index = 0;

  setInterval(() => {
    roleEl.classList.add("switching");
    setTimeout(() => {
      index = (index + 1) % roles.length;
      roleEl.textContent = roles[index];
      roleEl.classList.remove("switching");
    }, 240);
  }, 2800);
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
      const offset = sec.offsetTop - 160;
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

function setupProjectFilters() {
  const filterWrap = document.getElementById("project-filters");
  const cards = document.querySelectorAll("#projects-container .project-card");
  if (!filterWrap || !cards.length) return;

  filterWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    const filter = btn.getAttribute("data-filter");
    filterWrap.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    cards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const show = filter === "all" || cat === filter;
      card.classList.toggle("hidden-card", !show);
    });
  });
}

function setupProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalPreview = document.getElementById("modal-preview");
  const modalCategory = document.getElementById("modal-category");
  const modalMetric = document.getElementById("modal-metric");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalStack = document.getElementById("modal-stack");
  const modalHighlights = document.getElementById("modal-highlights");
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
    if (modalPreview) modalPreview.innerHTML = renderProjectPreview(project);
    if (modalCategory) modalCategory.textContent = project.categoryLabel || "";
    if (modalMetric) {
      modalMetric.textContent = project.metric || "";
      modalMetric.style.display = project.metric ? "inline-block" : "none";
    }
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    if (modalStack) {
      modalStack.innerHTML = Array.isArray(project.stack)
        ? project.stack.map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`).join("")
        : "";
    }

    if (modalHighlights) {
      if (Array.isArray(project.highlights) && project.highlights.length > 0) {
        modalHighlights.innerHTML = project.highlights
          .map((point) => `<li>${escapeHtml(point)}</li>`)
          .join("");
        modalHighlights.style.display = "block";
      } else {
        modalHighlights.innerHTML = "";
        modalHighlights.style.display = "none";
      }
    }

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

function setupCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const email =
      typeof PORTFOLIO_DETAILS !== "undefined" && PORTFOLIO_DETAILS.contactEmail
        ? PORTFOLIO_DETAILS.contactEmail
        : "chiragsingh3102@gmail.com";

    try {
      await navigator.clipboard.writeText(email);
      btn.innerHTML = `<i class="bx bx-check"></i> Copied!`;
      setTimeout(() => {
        btn.innerHTML = `<i class="bx bx-copy"></i> Copy Email`;
      }, 2000);
    } catch {
      btn.innerHTML = `<i class="bx bx-envelope"></i> ${escapeHtml(email)}`;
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

    if (targetEmail) {
      const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`;
      window.location.href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    }

    statusEl.textContent = `Thanks, ${name}! Your message has been prepared for ${targetEmail || "Chirag Singh"}.`;
    form.reset();
  });
}

function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
