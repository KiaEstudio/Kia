"use strict";

const whatsappNumber = "5581986394276";
const whatsappUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

// The mobile menu is part of the fixed header. It never changes body overflow.
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu() {
  header.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  const opening = !header.classList.contains("is-open");
  header.classList.toggle("is-open", opening);
  menuToggle.setAttribute("aria-expanded", String(opening));
  menuToggle.setAttribute("aria-label", opening ? "Fechar menu" : "Abrir menu");
});
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("click", (event) => {
  if (header.classList.contains("is-open") && !header.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus({ preventScroll: true });
  }
});
window.matchMedia("(min-width: 1101px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

// Keep the complete service content in HTML and make only the display interactive.
const tabs = [...document.querySelectorAll(".service-tab")];

function activateTab(tab, focus = false) {
  tabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
  });
  if (focus) {
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
      : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    activateTab(tabs[next], true);
  });
});

// Individual service and package links work even if JavaScript is unavailable;
// JavaScript adds the selected subject to their WhatsApp message.
document.querySelectorAll("[data-wa-service]").forEach((link) => {
  link.href = whatsappUrl(`Olá, vim pelo site do Kia Estúdio e gostaria de um orçamento para: ${link.dataset.waService}.`);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
document.querySelectorAll("[data-wa-package]").forEach((link) => {
  link.href = whatsappUrl(`Olá, vim pelo site do Kia Estúdio e gostaria de consultar a disponibilidade do pacote ${link.dataset.waPackage} para Pré-Wedding, Noivado ou Casamento.`);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Filters use the native hidden attribute, which also removes invisible cards
// from keyboard navigation and from the masonry layout.
const filterButtons = [...document.querySelectorAll(".filter-button")];
const portfolioCards = [...document.querySelectorAll(".portfolio-card")];
const portfolioMore = document.getElementById("portfolio-more");
const portfolioCount = document.getElementById("portfolio-count");
const pageSize = 12;
let visibleCount = pageSize;
let currentCategory = "all";

function updatePortfolio() {
  const matches = portfolioCards.filter((card) => currentCategory === "all" || card.dataset.category === currentCategory);
  matches.forEach((card, index) => { card.hidden = index >= visibleCount; });
  portfolioCards.forEach((card) => {
    if (!matches.includes(card)) card.hidden = true;
  });
  const shown = Math.min(matches.length, visibleCount);
  portfolioCount.textContent = `Exibindo ${shown} de ${matches.length} projetos`;
  portfolioMore.hidden = shown >= matches.length;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.filter;
    visibleCount = pageSize;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updatePortfolio();
  });
});
portfolioMore.addEventListener("click", () => {
  visibleCount += pageSize;
  updatePortfolio();
});
updatePortfolio();

// A native dialog provides Escape and keyboard focus handling. One close
// handler owns the body lock cleanup for button, backdrop, and Escape alike.
const lightbox = document.getElementById("portfolio-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
let previousFocus = null;

portfolioCards.forEach((card) => {
  if (card.classList.contains("portfolio-placeholder")) return;
  card.addEventListener("click", () => {
    const sourceImage = card.querySelector("img");
    if (typeof lightbox.showModal !== "function") {
      window.open(sourceImage.src, "_blank", "noopener,noreferrer");
      return;
    }
    previousFocus = card;
    lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
    lightboxImage.alt = sourceImage.alt;
    document.getElementById("lightbox-title").textContent = card.dataset.title;
    document.getElementById("lightbox-caption").textContent = card.dataset.caption;
    lightbox.showModal();
    document.body.classList.add("has-dialog");
    lightbox.querySelector(".lightbox-close").focus({ preventScroll: true });
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  document.body.classList.remove("has-dialog");
  lightboxImage.removeAttribute("src");
  if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  previousFocus = null;
});

// The form sends no data to a server; it prepares a message in WhatsApp.
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Olá, vim pelo site do Kia Estúdio e gostaria de um orçamento!",
    `Nome: ${String(data.get("nome")).trim()}`,
    `Serviço de interesse: ${String(data.get("servico")).trim()}`,
    `Mensagem: ${String(data.get("mensagem")).trim()}`
  ].join("\n");
  const link = document.createElement("a");
  link.href = whatsappUrl(message);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.append(link);
  link.click();
  link.remove();
});

// Elements remain visible without JavaScript and if observation is unsupported.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}
