/* =========================================================
   Muhammad Gunawan — Portfolio interactions
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar a');
    const sections = document.querySelectorAll('section[id]');

    /* ---- Mobile menu toggle ---- */
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });

    /* close menu when a link is clicked */
    navLinks.forEach(link => link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }));

    /* ---- Sticky header ---- */
    const onScroll = () => header.classList.toggle('sticky', window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll);

    /* ---- Active nav link via IntersectionObserver ---- */
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(a => {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(sec => navObserver.observe(sec));

    /* ---- Scroll reveal ---- */
    const revealTargets = document.querySelectorAll(
        '.heading, .home-content, .home-img, .about-img, .about-content, .timeline-item, .skill-card, .cert-card, .edu-card, .project-card, .projects-more, .contact-info, .contact form'
    );
    revealTargets.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = (i % 6) * 0.06 + 's';
    });

    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => revealObserver.observe(el));

    /* ---- Typing effect ---- */
    const typingEl = document.querySelector('.typing');
    if (typingEl) {
        const words = [
            'Operations Manager',
            'Cybersecurity Consultant',
            'SOC Analyst (L2)',
            'Digital Transformation Lead'
        ];
        let w = 0, c = 0, deleting = false;

        const type = () => {
            const word = words[w];
            typingEl.textContent = word.substring(0, c);

            if (!deleting && c < word.length) {
                c++;
                setTimeout(type, 90);
            } else if (deleting && c > 0) {
                c--;
                setTimeout(type, 45);
            } else {
                if (!deleting) {
                    deleting = true;
                    setTimeout(type, 1600);
                } else {
                    deleting = false;
                    w = (w + 1) % words.length;
                    setTimeout(type, 300);
                }
            }
        };
        type();
    }

    /* ---- Animated stat counters ---- */
    const counters = document.querySelectorAll('.stat-card h4[data-count]');
    const runCounter = el => {
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();
        const step = now => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target) + suffix;
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });
    counters.forEach(el => counterObserver.observe(el));

});
