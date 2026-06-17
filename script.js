/* ── Sector tabs ── */
const sectorTabs = document.querySelectorAll("[data-sector-tab]");
const sectorPanels = document.querySelectorAll("[data-sector-panel]");

if (sectorTabs.length) {
  sectorTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const sector = tab.dataset.sectorTab;

      sectorTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      sectorPanels.forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-hidden", "true");
      });

      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      const active = document.querySelector(`[data-sector-panel="${sector}"]`);
      if (active) {
        active.classList.add("is-active");
        active.removeAttribute("aria-hidden");
      }
    });
  });
}

/* ── Capability panels ── */
const capabilityPanels = document.querySelectorAll("[data-capability-panel]");

if (capabilityPanels.length) {
  const setActive = (panel) => {
    capabilityPanels.forEach((p) => p.classList.remove("is-active"));
    panel.classList.add("is-active");
  };

  capabilityPanels.forEach((panel) => {
    panel.addEventListener("mouseenter", () => setActive(panel));
    panel.addEventListener("focusin", () => setActive(panel));
    panel.addEventListener("click", () => setActive(panel));
  });
}

/* ── Header scroll state ── */
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");

if (header) {
  const setHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24 || !document.querySelector(".hero"));
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
}

if (nav && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menüyü aç");
    }
  });
}

const description = document.querySelector("[data-character-count]");
const characterCurrent = document.querySelector("[data-character-current]");

if (description && characterCurrent) {
  const updateCharacterCount = () => {
    characterCurrent.textContent = String(description.value.length);
  };

  description.addEventListener("input", updateCharacterCount);
  updateCharacterCount();
}

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});

const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("is-error");

    if (!contactForm.checkValidity()) {
      formStatus.textContent = "Lütfen zorunlu alanları eksiksiz doldurun.";
      formStatus.classList.add("is-error");
      contactForm.reportValidity();
      return;
    }

    formStatus.textContent = "Talebiniz alındı. Ekibimiz sizinle iletişime geçecektir.";
    contactForm.reset();

    if (characterCurrent) {
      characterCurrent.textContent = "0";
    }
  });
}
