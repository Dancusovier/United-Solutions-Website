// script.js
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const sideMenu = document.getElementById('side-menu');
const overlay = document.getElementById('overlay');

function openMenu() {
    sideMenu.classList.add('open');
    overlay.style.display = 'block';
    sideMenu.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
    sideMenu.classList.remove('open');
    overlay.style.display = 'none';
    sideMenu.setAttribute('aria-hidden', 'true');
}

menuBtn.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// Optional: close menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});
