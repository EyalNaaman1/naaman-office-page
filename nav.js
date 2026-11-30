// Top menu and accessibility-widget behaviour shared by all pages.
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

// Labels for the Enable accessibility widget. Its button position is left to the widget.
window.addEventListener('load', () => {
    const label = (selector, text) => document.querySelector(selector)?.setAttribute('aria-label', text);
    const timer = setInterval(() => {
        label('[data-enable-lang="he_IL"]', 'שנה שפה לעברית');
        label('[data-enable-lang="en_US"]', 'Change language to English');
        label('#enable-modal', 'תפריט נגישות');
        const toolbar = document.getElementById('enable-toolbar-buttons');
        if (toolbar) {
            toolbar.setAttribute('aria-labelledby', 'enable-toolbar-trigger');
            toolbar.removeAttribute('aria-labeledby');
            toolbar.setAttribute('role', 'menu');
            clearInterval(timer);
        }
    }, 500);
    setTimeout(() => clearInterval(timer), 5000);
});

// Keep the accessibility button on the left, clear of the call and WhatsApp buttons.
// Only shifts it sideways; its height stays wherever the widget puts it.
function moveAccessibilityButtonLeft() {
    const button = document.getElementById('enable-toolbar-trigger') || document.getElementById('enable-floating-btn');
    if (!button) return;
    const box = button.getBoundingClientRect();
    if (!box.width) return;
    if (Math.abs(box.left - 20) < 2) {
        button.setAttribute('data-placed', ''); // style.css shows it from now on
        return;
    }
    const shifted = parseFloat(button.style.translate) || 0;
    button.style.translate = `${shifted + 20 - box.left}px 0`;
    requestAnimationFrame(moveAccessibilityButtonLeft);
}
// move it as soon as the widget adds it, then keep it there
new MutationObserver(() => requestAnimationFrame(moveAccessibilityButtonLeft))
    .observe(document.body, { childList: true, subtree: true });
// shortcut: polls because the widget repositions on its own; use Enable's own position setting if the account has one
setInterval(moveAccessibilityButtonLeft, 700);
window.addEventListener('resize', moveAccessibilityButtonLeft);
