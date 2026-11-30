const toggle = document.querySelector(".aq-menu");
const nav = document.querySelector("#aq-nav");
const menuIcon = toggle.innerHTML;

function setOpen(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  toggle.innerHTML = open ? '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg>' : menuIcon;
}
toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setOpen(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setOpen(false);
    toggle.focus();
  }
});
