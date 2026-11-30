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

    // the home page handles its phone menu in main.js
    if (document.getElementById('contactForm')) return;
    const toggle = document.getElementById('navToggle'), panel = document.getElementById('mobileNav');
    const setOpen = (open) => {
        panel.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'סגור תפריט ניווט' : 'פתח תפריט ניווט');
    };
    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();
