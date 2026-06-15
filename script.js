document.addEventListener('DOMContentLoaded', () => {
    const yearLabel = document.getElementById('year');
    const moviesGrid = document.getElementById('movies-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const extraContent = document.getElementById('extra-content');
    const knowMoreBtn = document.querySelector('.hero .cta');
    const botaoContato = document.getElementById('botao-contato');
    const secaoContato = document.getElementById('secao-contato');
    const botaoLogo = document.querySelector('.logo-modal-trigger');
    const modalManifesto = document.getElementById('modal-manifesto');
    const fecharModal = document.querySelector('.modal-close');

    const movies = [
        {
            title: 'Nebula Drift',
            genre: 'Ficção Científica',
            year: '2025',
            rating: '8.9'
        },
        {
            title: 'Noite Vermelha',
            genre: 'Ação',
            year: '2024',
            rating: '8.4'
        },
        {
            title: 'Luzes da Estação',
            genre: 'Drama',
            year: '2023',
            rating: '8.1'
        },
        {
            title: 'Orbit Zero',
            genre: 'Ficção Científica',
            year: '2025',
            rating: '8.7'
        },
        {
            title: 'Fronteira Sombria',
            genre: 'Ação',
            year: '2024',
            rating: '8.3'
        },
        {
            title: 'A Última Música',
            genre: 'Drama',
            year: '2022',
            rating: '8.0'
        }
    ];

    const renderMovies = (filter = 'all') => {
        const filtered = filter === 'all' 
            ? movies 
            : movies.filter(m => m.genre === filter);

        moviesGrid.innerHTML = filtered.map(movie => `
            <div class="movie-card">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <div class="movie-meta">
                        <span>${movie.genre}</span>
                        <span>${movie.rating} ★</span>
                    </div>
                </div>
            </div>
        `).join('');
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMovies(btn.dataset.filter);
        });
    });

    if (yearLabel) {
        yearLabel.textContent = new Date().getFullYear();
    }

    if (knowMoreBtn && extraContent) {
        knowMoreBtn.addEventListener('click', (event) => {
            event.preventDefault();
            extraContent.classList.remove('hidden');
            extraContent.classList.add('visible');
            document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (botaoContato && secaoContato) {
        botaoContato.addEventListener('click', (event) => {
            event.preventDefault();
            secaoContato.classList.toggle('mostrar');
        });
    }

    if (botaoLogo && modalManifesto) {
        botaoLogo.addEventListener('click', () => {
            modalManifesto.classList.add('aberto');
            modalManifesto.setAttribute('aria-hidden', 'false');
        });
    }

    if (fecharModal && modalManifesto) {
        fecharModal.addEventListener('click', () => {
            modalManifesto.classList.remove('aberto');
            modalManifesto.setAttribute('aria-hidden', 'true');
        });
    }

    if (modalManifesto) {
        modalManifesto.addEventListener('click', (event) => {
            if (event.target === modalManifesto) {
                modalManifesto.classList.remove('aberto');
                modalManifesto.setAttribute('aria-hidden', 'true');
            }
        });
    }

    renderMovies();
});