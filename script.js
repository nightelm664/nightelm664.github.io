(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        nav.classList.remove('is-open');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        nav.classList.remove('is-open');
      }
    });
  }

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

// YouTube lite embeds: load the player only when a YouTube card's play button is clicked.
(function () {
  document.querySelectorAll(".video-card[data-yt]").forEach(function (card) {
    card.addEventListener("click", function (e) {
      var play = e.target.closest && e.target.closest(".video-play");
      if (!play || card.querySelector("iframe")) return;
      e.preventDefault();
      var f = document.createElement("iframe");
      f.className = "video-embed";
      f.src = "https://www.youtube-nocookie.com/embed/" + card.getAttribute("data-yt") + "?autoplay=1&rel=0";
      f.title = "YouTube video player";
      f.allow = "autoplay; encrypted-media; picture-in-picture";
      f.allowFullscreen = true;
      card.appendChild(f);
    });
  });
})();

