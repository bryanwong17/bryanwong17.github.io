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

// GitHub stars on the Code page: the page carries the counts from the last build, and the visitor's browser
// refreshes them, keeping the result for an hour.
(() => {
  const items = [...document.querySelectorAll("[data-repo]")];
  if (!items.length || !window.fetch) return;
  const store = "paper-stats-v1";
  const hour = 3600 * 1000;
  let cache = {};
  try {
    cache = JSON.parse(localStorage.getItem(store)) || {};
  } catch {}
  const keyOf = (el) => "repo:" + el.dataset.repo;
  const show = () =>
    items.forEach((el) => {
      const hit = cache[keyOf(el)];
      if (!hit || !Number.isInteger(hit.n)) return;
      el.querySelector(".n").textContent = hit.n.toLocaleString("en-US");
      el.querySelector(".unit").textContent = hit.n === 1 ? el.dataset.one : el.dataset.many;
      el.hidden = hit.n === 0;
    });
  show();
  const stale = (key) => !cache[key] || Date.now() - cache[key].t > hour;
  const save = (key, n) => Number.isInteger(n) && (cache[key] = { n, t: Date.now() });
  const repos = [...new Set(items.map((el) => el.dataset.repo))].filter((r) => stale("repo:" + r));
  if (!repos.length) return;
  const json = (url) => fetch(url, { headers: { Accept: "application/json" } }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  // One search request covers every repository on the page (GitHub allows 60 plain requests an
  // hour per network); fork:true keeps forked repositories in the results.
  const jobs = [
    json("https://api.github.com/search/repositories?per_page=100&q=" + repos.map((r) => "repo:" + r).join("+") + "+fork:true").then((d) =>
      d.items.forEach((r) => {
        const name = repos.find((x) => x.toLowerCase() === r.full_name.toLowerCase());
        if (name) save("repo:" + name, r.stargazers_count);
      })
    ),
  ];
  Promise.allSettled(jobs).then(() => {
    try {
      localStorage.setItem(store, JSON.stringify(cache));
    } catch {}
    show();
  });
})();
