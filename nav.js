// Top menu behaviour shared by all pages.
(function () {
    const menus = document.querySelectorAll('.nav-info');
    // close the "מידע" list when clicking elsewhere or pressing Escape
    document.addEventListener('click', (e) => menus.forEach((menu) => { if (!menu.contains(e.target)) menu.open = false; }));
    menus.forEach((menu) => menu.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !menu.open) return;
        e.stopPropagation(); // so it does not also open the accessibility widget
        menu.open = false;
        menu.querySelector('summary').focus();
    }));

    // Back from an information page returns to the same place on the home page
    if (document.getElementById('contactForm')) {
        window.addEventListener('pagehide', () => sessionStorage.setItem('homeScroll', window.scrollY));
        if (sessionStorage.getItem('returnToPlace')) {
            sessionStorage.removeItem('returnToPlace');
            const restore = () => window.scrollTo({ top: Number(sessionStorage.getItem('homeScroll')) || 0, behavior: 'instant' });
            restore();
            window.addEventListener('load', restore, { once: true }); // again once fonts and images settle
        }
        return; // the home page handles its phone menu in main.js
    }
    document.querySelectorAll('[data-back-home]').forEach((link) =>
        link.addEventListener('click', () => sessionStorage.setItem('returnToPlace', '1')));
    const toggle = document.getElementById('navToggle'), panel = document.getElementById('mobileNav');
    const setOpen = (open) => {
        panel.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'סגור תפריט ניווט' : 'פתח תפריט ניווט');
    };
    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();
