// Light/dark toggle. Each page's <head> sets the starting theme before first paint.
const root = document.documentElement;
const button = document.querySelector(".theme");

function label() {
  button.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
}

button.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  label();
});

label();
button.hidden = false;
