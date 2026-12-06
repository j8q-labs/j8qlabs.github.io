/* J8Q Labs — shared behavior: header scroll state, dropdown menus,
   mobile drawer (with focus trap), reveal-on-scroll, contact form.
   Every page adds `js` to <html> via an inline one-liner before this loads;
   all styling that hides content is gated on that class. */

(function () {
    'use strict';

    /* ------------------------------------------------ Header scroll state */
    var header = document.querySelector('.site-header');
    if (header) {
        var hero = document.querySelector('.hero');
        var threshold = 8;

        var computeThreshold = function () {
            threshold = hero ? Math.max(hero.offsetHeight - header.offsetHeight, 8) : 8;
        };

        var onScroll = function () {
            header.classList.toggle('scrolled', window.scrollY > threshold);
        };

        computeThreshold();
        onScroll();
        window.addEventListener('resize', computeThreshold);
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ------------------------------------------------------ Dropdown menus */
    var dropdowns = Array.prototype.slice.call(document.querySelectorAll('.nav-dropdown'));

    function closeDropdown(dd) {
        dd.classList.remove('open');
        var toggle = dd.querySelector('.nav-drop-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }

    function closeAllDropdowns() {
        dropdowns.forEach(closeDropdown);
    }

    dropdowns.forEach(function (dd) {
        var toggle = dd.querySelector('.nav-drop-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', function () {
            var isOpen = dd.classList.contains('open');
            closeAllDropdowns();
            if (!isOpen) {
                dd.classList.add('open');
                toggle.setAttribute('aria-expanded', 'true');
            }
        });

        dd.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && dd.classList.contains('open')) {
                closeDropdown(dd);
                toggle.focus();
            }
        });
    });

    document.addEventListener('click', function (e) {
        if (!e.target.closest('.nav-dropdown')) closeAllDropdowns();
    });

    /* ------------------------------------------------------- Mobile drawer */
    var drawer = document.getElementById('mobile-drawer');
    var drawerToggle = document.querySelector('.nav-toggle');
    var backdrop = document.querySelector('.drawer-backdrop');

    if (drawer && drawerToggle) {
        var focusablesSelector =
            'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

        var openDrawer = function () {
            drawer.classList.add('open');
            if (backdrop) backdrop.classList.add('open');
            drawerToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            /* Force a style recalc so the drawer is visible before we focus into
               it — focus() on a visibility:hidden element is a no-op. */
            void drawer.offsetHeight;
            var first = drawer.querySelector(focusablesSelector);
            if (first) first.focus();
        };

        var closeDrawer = function (returnFocus) {
            drawer.classList.remove('open');
            if (backdrop) backdrop.classList.remove('open');
            drawerToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            if (returnFocus !== false) drawerToggle.focus();
        };

        drawerToggle.addEventListener('click', function () {
            if (drawer.classList.contains('open')) closeDrawer();
            else openDrawer();
        });

        var closeBtn = drawer.querySelector('.drawer-close');
        if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(); });

        if (backdrop) backdrop.addEventListener('click', function () { closeDrawer(); });

        drawer.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeDrawer();
                return;
            }
            if (e.key !== 'Tab') return;
            /* Trap focus inside the open drawer */
            var focusables = Array.prototype.slice
                .call(drawer.querySelectorAll(focusablesSelector))
                .filter(function (el) { return el.offsetParent !== null; });
            if (!focusables.length) return;
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });

        /* Accordion groups inside the drawer */
        Array.prototype.slice
            .call(drawer.querySelectorAll('.drawer-group-toggle'))
            .forEach(function (groupToggle) {
                groupToggle.addEventListener('click', function () {
                    var expanded = groupToggle.getAttribute('aria-expanded') === 'true';
                    groupToggle.setAttribute('aria-expanded', String(!expanded));
                });
            });

        /* Close the drawer when a link inside it is followed (same-page anchors) */
        drawer.addEventListener('click', function (e) {
            if (e.target.closest('a')) closeDrawer(false);
        });
    }

    /* --------------------------------------------------- Reveal on scroll */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (revealEls.length) {
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!('IntersectionObserver' in window) || reduceMotion) {
            revealEls.forEach(function (el) { el.classList.add('revealed'); });
        } else {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
            revealEls.forEach(function (el) { observer.observe(el); });
        }
    }

    /* -------------------------------------------------------- Contact form */
    // Contact form: post through FormSubmit's AJAX endpoint and show
    // "Message sent." only when FormSubmit says it accepted the message.
    // Without JavaScript the form posts to its plain action URL instead.
    var contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        var errorMsg = document.createElement('p');
        errorMsg.className = 'form-error';
        errorMsg.setAttribute('role', 'alert');
        errorMsg.hidden = true;
        contactForm.appendChild(errorMsg);

        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            var form = e.target;
            var button = form.querySelector('.submit-button');
            var successMsg = form.querySelector('.form-success');
            var ajaxUrl = form.action.replace('://formsubmit.co/', '://formsubmit.co/ajax/');

            errorMsg.hidden = true;
            button.textContent = 'Sending...';
            button.disabled = true;

            try {
                var response = await fetch(ajaxUrl, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { 'Accept': 'application/json' }
                });
                var data = await response.json().catch(function () { return {}; });
                if (!response.ok || String(data.success) !== 'true') {
                    throw new Error(data.message || ('FormSubmit returned HTTP ' + response.status));
                }
                form.reset();
                button.style.display = 'none';
                successMsg.style.display = 'flex';
            } catch (error) {
                console.error('Contact form not sent:', error);
                button.textContent = 'Send Message';
                button.disabled = false;
                errorMsg.textContent = "The message wasn't sent. Please try again in a few minutes.";
                errorMsg.hidden = false;
            }
        });
    }
})();
