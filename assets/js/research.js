// Theme button: dark by default, the visitor's choice is remembered.
(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme");
  const update = () => button.setAttribute("aria-pressed", root.dataset.theme === "dark");
  update();
  button.hidden = false;
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    update();
    try {
      localStorage.setItem("site-theme", root.dataset.theme);
    } catch {}
  });
})();

// Figure viewer: enlarge a paper figure without leaving the page.
(() => {
  const viewer = document.querySelector(".figure-viewer");
  if (!viewer?.showModal) return;
  const scroll = viewer.querySelector(".figure-scroll");
  const zoom = viewer.querySelector(".zoom");
  const setZoom = (enlarge) => {
    scroll.classList.toggle("enlarged", enlarge);
    zoom.textContent = enlarge ? "Fit" : "Zoom in";
    scroll.scrollTo(0, 0);
  };
  zoom.addEventListener("click", () => setZoom(!scroll.classList.contains("enlarged")));
  document.querySelectorAll("a.paper-figure").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = new Image();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      viewer.querySelector("#figure-title").textContent = link.dataset.caption;
      scroll.replaceChildren(image);
      setZoom(false);
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
})();
