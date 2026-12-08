"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");
const navLinks = [...document.querySelectorAll(".nav__link")];

function closeMenu() {
  if (!menuToggle || !menu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menu.classList.remove("is-open");
}

menuToggle?.addEventListener("click", () => {
  const opening = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(opening));
  menuToggle.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
  menu.classList.toggle("is-open", opening);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("click", (event) => {
  if (menu?.classList.contains("is-open") && !menu.contains(event.target) && !menuToggle?.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => activeObserver.observe(section));
}

const roleElement = document.querySelector("#typed-role");
const roles = [
  "Associate DevOps Engineer",
  "Cloud Infrastructure | AWS",
  "CI/CD | Docker | Jenkins",
  "Monitoring | Prometheus | Grafana"
];

if (roleElement && !reducedMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  const typeNext = () => {
    const current = roles[roleIndex];
    if (deleting) {
      characterIndex -= 1;
      roleElement.textContent = current.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(typeNext, 350);
        return;
      }
      window.setTimeout(typeNext, 35);
      return;
    }

    const next = roles[roleIndex];
    characterIndex += 1;
    roleElement.textContent = next.slice(0, characterIndex);
    if (characterIndex >= next.length) {
      deleting = true;
      window.setTimeout(typeNext, 1800);
      return;
    }
    window.setTimeout(typeNext, 55);
  };

  window.setTimeout(typeNext, 1800);
}

const portrait = document.querySelector("#portrait-frame");
if (portrait && finePointer && !reducedMotion) {
  portrait.addEventListener("pointermove", (event) => {
    const bounds = portrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;
    portrait.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  portrait.addEventListener("pointerleave", () => {
    portrait.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
}

const cursorGlow = document.querySelector(".cursor-glow");
if (cursorGlow && finePointer && !reducedMotion) {
  let cursorFrame = 0;
  let pointerX = 0;
  let pointerY = 0;
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (cursorFrame) return;
    cursorFrame = window.requestAnimationFrame(() => {
      cursorGlow.style.left = `${pointerX}px`;
      cursorGlow.style.top = `${pointerY}px`;
      document.body.classList.add("cursor-active");
      cursorFrame = 0;
    });
  }, { passive: true });
  document.addEventListener("pointerleave", () => document.body.classList.remove("cursor-active"));
}

document.querySelectorAll(".glass").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (!finePointer) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  });
});

if (finePointer && !reducedMotion) {
  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      button.style.transform = `translate(${x * 0.06}px, ${y * 0.1 - 2}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.querySelector("#copy-email")?.addEventListener("click", async () => {
  const email = "sharkeshjohnson@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email address copied.");
  } catch {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = email;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.append(temporaryInput);
    temporaryInput.select();
    const copied = document.execCommand("copy");
    temporaryInput.remove();
    showToast(copied ? "Email address copied." : email);
  }
});

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const sender = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const subject = `Portfolio contact from ${name}`;
  const body = `Name: ${name}\nEmail: ${sender}\n\n${message}`;
  const mailto = `mailto:sharkeshjohnson@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

const modal = document.querySelector("#resume-modal");
const openModalButton = document.querySelector("#open-resume");
const closeModalButton = document.querySelector("#close-resume");
let previouslyFocusedElement = null;

function getModalFocusableElements() {
  return [...modal.querySelectorAll('a[href], button:not([disabled]), iframe, object, [tabindex]:not([tabindex="-1"])')]
    .filter((element) => element.offsetParent !== null);
}

function openModal() {
  if (!modal) return;
  previouslyFocusedElement = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeModalButton?.focus();
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  previouslyFocusedElement?.focus();
}

openModalButton?.addEventListener("click", openModal);
closeModalButton?.addEventListener("click", closeModal);
modal?.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

modal?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key !== "Tab") return;
  const focusable = getModalFocusableElements();
  if (!focusable.length) {
    event.preventDefault();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
