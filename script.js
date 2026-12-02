document.addEventListener("DOMContentLoaded", function() {
  const dmToggle = document.getElementById("dmToggle");
  const body = document.body;

  // Dark is the default; only an explicit "light" choice turns it off.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
  body.classList.toggle("dark-mode", savedTheme !== "light");

  if (dmToggle) dmToggle.addEventListener("click", function() {
      body.classList.toggle("dark-mode");
      try { localStorage.setItem("theme", body.classList.contains("dark-mode") ? "dark" : "light"); } catch (e) {}
  });

  // Call updateTimezone when the DOM is fully loaded
  updateTimezone();
  updateTime();
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
  // Update the time every second
  setInterval(updateTime, 1000);

  const hamburger = document.querySelector('.navbar__hamburger');
  const menu = document.querySelector('.navbar__menu');

  function closeMenu() {
    if (!hamburger || !menu) return;
    hamburger.classList.remove('active');
    menu.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('menu-open');
  }

  if (hamburger && menu) hamburger.addEventListener('click', function() {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.classList.toggle('active', !isOpen);
      menu.classList.toggle('active', !isOpen);
      hamburger.setAttribute('aria-expanded', String(!isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      document.body.classList.toggle('menu-open', !isOpen);
  });

  if (menu) menu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
      if (menu && hamburger && !menu.contains(e.target) && !hamburger.contains(e.target)) {
          closeMenu();
      }
  });
});

function updateTimezone() {
  const timezoneElement = document.getElementById("timezone");
  const utcOffsetElement = document.getElementById("utc-offset");
  if (!timezoneElement || !utcOffsetElement) return;

  const now = new Date();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offset = now.getTimezoneOffset() / -60;

  timezoneElement.textContent = timezone;
  utcOffsetElement.textContent = `UTC ${offset >= 0 ? "+" + offset : offset}`;
}

function updateTime() {
  const timeElement = document.getElementById("time");
  if (!timeElement) return;
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' });

  timeElement.textContent = timeString;
}
/* ---------- Analytics: push click events to the dataLayer (GTM-ready) ---------- */
window.dataLayer = window.dataLayer || [];
document.addEventListener("click", function (e) {
  var link = e.target.closest ? e.target.closest("a[data-track]") : null;
  if (!link) return;
  window.dataLayer.push({
    event: "portfolio_click",
    click_type: link.getAttribute("data-track"),
    link_url: link.href,
    link_text: (link.textContent || "").trim().slice(0, 60)
  });
});

/* ---------- Nav highlight and scroll reveal ---------- */
document.addEventListener("DOMContentLoaded", function () {
  if (!("IntersectionObserver" in window)) return;

  // Highlight the nav link for the section currently in view
  var navLinks = document.querySelectorAll('.navbar__link[href^="#"], .footer__links a[href^="#"]');
  if (navLinks.length) {
    var sections = ["home", "about", "projects", "experience", "tools"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // Fade sections in as they scroll into view (skipped for reduced motion)
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".about, .tools, .skills, .showcase, .career, .contact").forEach(function (el) {
    el.classList.add("reveal");
    reveal.observe(el);
  });
});
