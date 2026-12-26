const btn = document.getElementById("btn");
const menu = document.getElementById("menu");
const setMenu = open => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("click", e => { if (!e.target.closest("nav")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
const grid = document.querySelector("#projects .grid");
const rest = [...grid.children].slice(4);
if (rest.length) {
  rest.forEach(card => card.classList.add("hide"));
  grid.id = "project-list";
  const more = document.createElement("button");
  more.type = "button";
  more.className = "more";
  more.textContent = "View more projects";
  more.setAttribute("aria-expanded", "false");
  more.setAttribute("aria-controls", grid.id);
  more.addEventListener("click", () => {
    const open = more.getAttribute("aria-expanded") === "false";
    rest.forEach(card => card.classList.toggle("hide", !open));
    more.textContent = open ? "View less" : "View more projects";
    more.setAttribute("aria-expanded", open);
    if (!open) grid.closest("section").scrollIntoView();
  });
  grid.after(more);
}

// LinkedIn-style "view more" inside every project card
document.querySelectorAll("#projects .card").forEach((card, i) => {
  const intro = card.querySelector("p:not([class])");
  const body = document.createElement("div");
  body.className = "body";
  body.id = "details-" + i;
  intro.before(body);
  body.append(intro, card.querySelector("ul"));
  const see = document.createElement("button");
  see.type = "button";
  see.className = "see";
  see.textContent = "…view more";
  see.setAttribute("aria-expanded", "false");
  see.setAttribute("aria-controls", body.id);
  see.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    see.textContent = open ? "view less" : "…view more";
    see.setAttribute("aria-expanded", open);
  });
  body.after(see);
  card.classList.add("clamp");
});


if ("IntersectionObserver" in window) {
  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    watcher.unobserve(e.target);
  }), { threshold: 0.05 });
  document.querySelectorAll(".node, section h2, .job, .card, dl, footer .wrap").forEach(el => {
    el.classList.add("reveal");
    watcher.observe(el);
  });
}

document.querySelectorAll(".hero .lead, #experience ul").forEach((el, i) => {
  el.classList.add("fold");
  el.id = el.id || "fold-" + i;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "fold-btn";
  toggle.textContent = "…view more";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", el.id);
  toggle.addEventListener("click", () => {
    const open = el.classList.toggle("open");
    toggle.textContent = open ? "view less" : "…view more";
    toggle.setAttribute("aria-expanded", open);
  });
  el.after(toggle);
});