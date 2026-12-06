(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("cv-theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  var bar = document.getElementById("progress");
  var nav = document.getElementById("nav");
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  var sections = links.map(function (link) { return document.querySelector(link.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle("is-on", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    sections.forEach(function (section) { if (section) watcher.observe(section); });
  }

  var canvas = document.getElementById("field");
  if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ctx = canvas.getContext("2d");
  var dots = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var count = Math.min(90, Math.floor(canvas.width * canvas.height / 18000));
    dots = [];
    for (var i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.3 + 0.4,
        s: Math.random() * 0.25 + 0.05
      });
    }
  }
  function frame() {
    var dark = root.getAttribute("data-theme") !== "light";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = dark ? "rgba(182,242,58,0.45)" : "rgba(74,116,0,0.35)";
    dots.forEach(function (dot) {
      dot.y -= dot.s;
      if (dot.y < 0) dot.y = canvas.height;
      ctx.fillRect(dot.x, dot.y, dot.r, dot.r);
    });
    requestAnimationFrame(frame);
  }
  resize();
  window.addEventListener("resize", resize);
  frame();
})();
