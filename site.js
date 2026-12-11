const header = document.querySelector(".header");
const menu = document.querySelector("#menu");
const button = document.querySelector(".menu-toggle");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  button.setAttribute("aria-expanded", String(open));
}

button.hidden = false;
header.classList.add("has-menu");
button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") === "false"));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    button.focus();
  }
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.14 });
  for (const section of document.querySelectorAll(".reveal")) {
    if (section.getBoundingClientRect().top > innerHeight) observer.observe(section);
  }
}
