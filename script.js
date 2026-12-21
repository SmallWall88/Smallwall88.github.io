"use strict";
const buttons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".project-grid .project");
const status = document.querySelector("#filter-status");
buttons.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  buttons.forEach(item => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  let count = 0;
  cards.forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
    if (!card.hidden) count++;
  });
  status.textContent = count + " projects shown.";
}));
