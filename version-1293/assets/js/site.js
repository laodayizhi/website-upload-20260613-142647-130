(function () {
  var navToggle = document.querySelector('.nav-toggle');
  var siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var prev = document.querySelector('.hero-prev');
  var next = document.querySelector('.hero-next');
  var current = 0;
  var timer = null;

  function showSlide(index) {
    if (!slides.length) {
      return;
    }

    current = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === current);
    });
  }

  function startHero() {
    if (!slides.length) {
      return;
    }

    window.clearInterval(timer);
    timer = window.setInterval(function () {
      showSlide(current + 1);
    }, 5200);
  }

  if (prev) {
    prev.addEventListener('click', function () {
      showSlide(current - 1);
      startHero();
    });
  }

  if (next) {
    next.addEventListener('click', function () {
      showSlide(current + 1);
      startHero();
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      showSlide(i);
      startHero();
    });
  });

  startHero();

  var searchInput = document.getElementById('siteSearch');
  var typeFilter = document.getElementById('typeFilter');
  var regionFilter = document.getElementById('regionFilter');
  var yearFilter = document.getElementById('yearFilter');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.filterable-card'));

  function valueOf(input) {
    return input ? input.value.trim().toLowerCase() : '';
  }

  function applyUrlQuery() {
    if (!searchInput) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');

    if (q) {
      searchInput.value = q;
    }
  }

  function filterCards() {
    if (!cards.length) {
      return;
    }

    var keyword = valueOf(searchInput);
    var typeValue = valueOf(typeFilter);
    var regionValue = valueOf(regionFilter);
    var yearValue = valueOf(yearFilter);

    cards.forEach(function (card) {
      var title = (card.getAttribute('data-title') || '').toLowerCase();
      var type = (card.getAttribute('data-type') || '').toLowerCase();
      var region = (card.getAttribute('data-region') || '').toLowerCase();
      var year = (card.getAttribute('data-year') || '').toLowerCase();
      var genre = (card.getAttribute('data-genre') || '').toLowerCase();
      var category = (card.getAttribute('data-category') || '').toLowerCase();
      var text = [title, type, region, year, genre, category].join(' ');
      var ok = true;

      if (keyword && text.indexOf(keyword) === -1) {
        ok = false;
      }

      if (typeValue && type !== typeValue) {
        ok = false;
      }

      if (regionValue && region !== regionValue) {
        ok = false;
      }

      if (yearValue && year !== yearValue) {
        ok = false;
      }

      card.classList.toggle('is-hidden', !ok);
    });
  }

  applyUrlQuery();
  [searchInput, typeFilter, regionFilter, yearFilter].forEach(function (input) {
    if (input) {
      input.addEventListener('input', filterCards);
      input.addEventListener('change', filterCards);
    }
  });
  filterCards();
})();
