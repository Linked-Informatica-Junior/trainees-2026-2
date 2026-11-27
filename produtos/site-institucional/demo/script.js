
const menuBtn = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

// Abrir e fechar o menu ao clicar no botão
menuBtn.addEventListener('click', () => {

    menuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');

    const aberto = menuBtn.classList.contains('active');

    menuBtn.setAttribute('aria-expanded', aberto);
    menuBtn.setAttribute(
        'aria-label',
        aberto ? 'Fechar menu' : 'Abrir menu'
    );
});

// Fechar o menu ao clicar em um link
const links = navMenu.querySelectorAll('a');

links.forEach(link => {
    link.addEventListener('click', () => {

        menuBtn.classList.remove('active');
        navMenu.classList.remove('active');

        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Abrir menu');
    });
});
