const marker = document.getElementById('marker');
const menu = document.getElementById('menu');

/*Move o marker para cima do link que o mouse entrou*/
function moveMarker(el) {
    const menuLeft = menu.getBoundingClientRect().left;
    const elLeft   = el.getBoundingClientRect().left;
    marker.style.left  = (elLeft - menuLeft) + "px";
    marker.style.width = el.offsetWidth + "px";
}

/*Inicializa o marker no primeiro link ao carregar a página*/
window.addEventListener('resize', () => {
    const activeLink = menu.querySelector('a.ativo') || menu.querySelector('a');
    moveMarker(activeLink);
});

/*Acompanha a rolagem da página*/
window.addEventListener('scroll', function () {
    const secoes = ['home', 'academia', 'contato'];

    secoes.forEach(function (id) {
        const secao = document.getElementById(id);
        if (!secao) return;

        const rect = secao.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
            const link = menu.querySelector('a[href="#' + id + '"]');
            if (link) moveMarker(link);
        }
    });
});

function toggleMenu() {
    const menu = document.getElementById('menu');
    menu.classList.toggle('open');
    
    // Opcional: Animação das barrinhas virando um "X"
    const bars = document.querySelectorAll('#menu-mobile .bar');
    // Você pode adicionar lógica de animação aqui se desejar
}

// Fechar o menu ao clicar em um link (importante para mobile)
document.querySelectorAll('#menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('menu').classList.remove('open');
    });
});

// ===== LÓGICA DO CARROSSEL =====
let currentIndex = 0;

function moveSlide(direction) {
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-item');
    
    // Verifica se os elementos existem para não dar erro no console
    if (!track || slides.length === 0) return;

    const totalSlides = slides.length;
    currentIndex += direction;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    }

    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
}

// Inicia o carrossel automático apenas se você quiser
setInterval(() => {
    moveSlide(1);
}, 5000);