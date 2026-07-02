/**
 * Prosody Intelligence Platform -- Internal Knowledge Base
 * Pure vanilla JavaScript. No dependencies.
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initNavigation();
        initFaqCards();
        initMetricCards();
        initScrollAnimations();
        initSmoothScroll();
        initActiveNav();
    });

    /* -- Navigation Toggle (Mobile) --------------------------------- */
    function initNavigation() {
        var toggle = document.getElementById('navToggle');
        var links = document.getElementById('navLinks');
        if (!toggle || !links) return;

        toggle.addEventListener('click', function () {
            links.classList.toggle('active');
            toggle.classList.toggle('active');
        });

        links.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                links.classList.remove('active');
                toggle.classList.remove('active');
            });
        });

        document.addEventListener('click', function (e) {
            if (!toggle.contains(e.target) && !links.contains(e.target)) {
                links.classList.remove('active');
                toggle.classList.remove('active');
            }
        });
    }

    /* -- FAQ Cards (Science Section) -------------------------------- */
    function initFaqCards() {
        document.querySelectorAll('[data-faq]').forEach(function (card) {
            var header = card.querySelector('.faq-header');
            if (!header) return;

            header.addEventListener('click', function () {
                var isOpen = card.classList.contains('open');

                // Close all others
                document.querySelectorAll('[data-faq].open').forEach(function (other) {
                    if (other !== card) other.classList.remove('open');
                });

                card.classList.toggle('open', !isOpen);
                header.setAttribute('aria-expanded', !isOpen);
            });
        });
    }

    /* -- Metric Cards (Metrics Section) ----------------------------- */
    function initMetricCards() {
        document.querySelectorAll('[data-metric]').forEach(function (card) {
            var header = card.querySelector('.metric-header');
            if (!header) return;

            header.addEventListener('click', function () {
                var isOpen = card.classList.contains('open');

                // Close all others
                document.querySelectorAll('[data-metric].open').forEach(function (other) {
                    if (other !== card) other.classList.remove('open');
                });

                card.classList.toggle('open', !isOpen);
                header.setAttribute('aria-expanded', !isOpen);
            });
        });
    }

    /* -- Scroll Animations ------------------------------------------ */
    function initScrollAnimations() {
        var selectors = [
            '.section-header', '.arch-card', '.faq-card',
            '.metric-card', '.tool-card', '.comparison-table',
            '.assessment-card', '.hybrid-card', '.verdict-card',
            '.final-recommendation', '.verdict-summary',
            '.pillar', '.arch-weights-table'
        ];

        selectors.forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el) {
                el.classList.add('fade-in');
            });
        });

        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.fade-in').forEach(function (el) {
                el.classList.add('visible');
            });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

        document.querySelectorAll('.fade-in').forEach(function (el) {
            observer.observe(el);
        });
    }

    /* -- Smooth Scroll ---------------------------------------------- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var id = this.getAttribute('href');
                if (id === '#') return;
                var target = document.querySelector(id);
                if (!target) return;
                e.preventDefault();
                var navH = document.querySelector('.nav').offsetHeight;
                var top = target.getBoundingClientRect().top + window.pageYOffset - navH;
                window.scrollTo({ top: top, behavior: 'smooth' });
            });
        });
    }

    /* -- Active Navigation State ------------------------------------ */
    function initActiveNav() {
        var sections = document.querySelectorAll('section[id]');
        var links = document.querySelectorAll('.nav-links a');

        function update() {
            var current = '';
            sections.forEach(function (section) {
                if (window.pageYOffset >= section.offsetTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            links.forEach(function (link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', throttle(update, 100));
        update();
    }

    /* -- Utility: Throttle ------------------------------------------ */
    function throttle(fn, limit) {
        var inThrottle;
        return function () {
            var args = arguments;
            var ctx = this;
            if (!inThrottle) {
                fn.apply(ctx, args);
                inThrottle = true;
                setTimeout(function () { inThrottle = false; }, limit);
            }
        };
    }
})();
