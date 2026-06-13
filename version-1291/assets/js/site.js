(function () {
    var menuButton = document.querySelector(".js-menu-toggle");
    var navLinks = document.querySelector(".js-nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            navLinks.classList.toggle("is-open");
        });
    }

    document.querySelectorAll("img").forEach(function (image) {
        image.addEventListener("error", function () {
            image.classList.add("image-missing");
        });
    });

    var hero = document.querySelector(".js-hero");

    if (hero) {
        var slides = Array.prototype.slice.call(hero.querySelectorAll(".hero-slide"));
        var dots = Array.prototype.slice.call(hero.querySelectorAll(".hero-dot"));
        var previous = hero.querySelector("[data-hero-prev]");
        var next = hero.querySelector("[data-hero-next]");
        var index = 0;
        var timer = null;

        function showSlide(nextIndex) {
            index = (nextIndex + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle("is-active", slideIndex === index);
            });
            dots.forEach(function (dot, dotIndex) {
                dot.classList.toggle("is-active", dotIndex === index);
            });
        }

        function startTimer() {
            stopTimer();
            timer = window.setInterval(function () {
                showSlide(index + 1);
            }, 5000);
        }

        function stopTimer() {
            if (timer) {
                window.clearInterval(timer);
                timer = null;
            }
        }

        if (previous) {
            previous.addEventListener("click", function () {
                showSlide(index - 1);
                startTimer();
            });
        }

        if (next) {
            next.addEventListener("click", function () {
                showSlide(index + 1);
                startTimer();
            });
        }

        dots.forEach(function (dot) {
            dot.addEventListener("click", function () {
                showSlide(Number(dot.getAttribute("data-hero-dot")) || 0);
                startTimer();
            });
        });

        hero.addEventListener("mouseenter", stopTimer);
        hero.addEventListener("mouseleave", startTimer);
        startTimer();
    }

    var filterInput = document.querySelector(".js-filter-input");
    var filterGrid = document.querySelector(".js-filter-grid");
    var emptyState = document.querySelector(".js-empty-state");
    var sortSelect = document.querySelector(".js-year-sort");

    if (filterInput && filterGrid) {
        var cards = Array.prototype.slice.call(filterGrid.querySelectorAll(".js-filter-item"));
        var searchParams = new URLSearchParams(window.location.search);
        var initialQuery = searchParams.get("q") || "";

        filterInput.value = initialQuery;

        function applyFilter() {
            var value = filterInput.value.trim().toLowerCase();
            var visible = 0;

            cards.forEach(function (card) {
                var haystack = (card.getAttribute("data-text") || "").toLowerCase();
                var matched = !value || haystack.indexOf(value) !== -1;
                card.style.display = matched ? "" : "none";
                if (matched) {
                    visible += 1;
                }
            });

            if (emptyState) {
                emptyState.classList.toggle("is-visible", visible === 0);
            }
        }

        function sortCards(order) {
            var sorted = cards.slice();
            if (order === "new") {
                sorted.sort(function (a, b) {
                    return Number(b.getAttribute("data-year")) - Number(a.getAttribute("data-year"));
                });
            }
            if (order === "old") {
                sorted.sort(function (a, b) {
                    return Number(a.getAttribute("data-year")) - Number(b.getAttribute("data-year"));
                });
            }
            sorted.forEach(function (card) {
                filterGrid.appendChild(card);
            });
        }

        filterInput.addEventListener("input", applyFilter);

        if (sortSelect) {
            sortSelect.addEventListener("change", function () {
                sortCards(sortSelect.value);
                applyFilter();
            });
        }

        applyFilter();
    }
})();
