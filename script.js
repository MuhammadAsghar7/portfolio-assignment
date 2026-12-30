"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");

if (menuToggle && primaryMenu) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryMenu.classList.toggle("is-open", !isExpanded);
  });

  primaryMenu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a") && window.matchMedia("(max-width: 650px)").matches) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryMenu.classList.remove("is-open");
    }
  });
}

const whatsappForm = document.querySelector("#whatsapp-form");

if (whatsappForm instanceof HTMLFormElement) {
  whatsappForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!whatsappForm.reportValidity()) return;

    const formData = new FormData(whatsappForm);
    const name = String(formData.get("name")).trim();
    const contact = String(formData.get("contact")).trim();
    const message = String(formData.get("message")).trim();
    const text = `Hello Muhammad, my name is ${name}.\nMy email or phone: ${contact}\n\n${message}`;
    const whatsappUrl = `https://wa.me/923001234567?text=${encodeURIComponent(text)}`;
    const openedWindow = window.open(whatsappUrl, "_blank");
    const formError = document.querySelector("#form-error");

    if (openedWindow) openedWindow.opener = null;
    if (formError instanceof HTMLElement) {
      formError.hidden = openedWindow !== null;
    }
  });
}

const printButton = document.querySelector("#print-resume");

if (printButton) {
  printButton.addEventListener("click", () => window.print());
}
