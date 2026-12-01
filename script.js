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
  
  if (hamburger && menu) hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      menu.classList.toggle('active');
      document.body.classList.toggle('menu-open');
  });

  if (hamburger) hamburger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hamburger.click(); }
  });

  if (menu) menu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
          hamburger.classList.remove('active');
          menu.classList.remove('active');
      });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
      if (menu && hamburger && !menu.contains(e.target) && !hamburger.contains(e.target)) {
          hamburger.classList.remove('active');
          menu.classList.remove('active');
          document.body.classList.remove('menu-open');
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