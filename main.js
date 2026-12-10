/* main.js — SETG-Tech : menu burger + animations au scroll */
(function () {
    'use strict';

    /* ----- Menu burger (mobile) ----- */
    var toggle = document.querySelector('.nav-toggle');
    if (toggle) {
        toggle.addEventListener('click', function () {
            var open = document.body.classList.toggle('nav-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        document.querySelectorAll('header nav a').forEach(function (link) {
            link.addEventListener('click', function () {
                document.body.classList.remove('nav-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ----- Apparition au scroll ----- */
    var targets = document.querySelectorAll(
        'main > section, main > article, .formation-item, blockquote, form'
    );
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        targets.forEach(function (el) {
            if (!el.closest('#hero')) {
                el.classList.add('reveal');
                observer.observe(el);
            }
        });
    }
})();
