function changeLanguage(lang) {
    document.querySelectorAll('[data-lang]').forEach(el => {
        el.style.display = (el.getAttribute('data-lang') === lang) ? 'block' : 'none';
    });
    document.querySelectorAll('nav a').forEach(a => {
        a.style.display = (a.getAttribute('data-lang') === lang) ? 'inline' : 'none';
    });
}
// Default to English
changeLanguage('en');