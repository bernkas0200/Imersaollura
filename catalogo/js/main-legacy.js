// Legacy fallback for environments where ES module imports fail (e.g., file:// in Chromium-based browsers)
(function () {
    if (window.location.protocol === 'file:' && window.self !== window.top) {
        document.body.innerHTML = `
            <div style="min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; color:white; background:#111; font-family:Arial,sans-serif; padding:2rem;">
                <h1 style="font-size:2rem; color:#e50914; margin-bottom:1rem;">Security origin blocked</h1>
                <p style="max-width:40rem; text-align:center; line-height:1.4;">This page is being loaded from <code>file://</code> inside a frame. Browser security policies treat each file URL as a unique origin, blocking script activity.</p>
                <p style="max-width:40rem; text-align:center; line-height:1.4; margin-top:0.8rem;">Open <strong>catalogo/catalogo.html</strong> directly in a new tab, or run a local HTTP server (recommended):<br><code>python -m http.server 5500</code></p>
            </div>
        `;
        return;
    }

    function getYouTubeId(url) {
        if (!url) return "7RUA0IOfar8";
        if (url.includes('v=')) {
            return url.split('v=')[1].split('&')[0];
        }
        return url.split('/').pop();
    }

    function getRandomMatchScore() {
        return Math.floor(Math.random() * 20 + 80);
    }

    function getRandomDuration(hasProgress) {
        return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
    }

    function getRandomAgeBadge() {
        return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
    }

    function createCard(item) {
        const card = document.createElement('div');
        card.className = 'movie-card';

        if (typeof item.progress === 'number' && item.progress > 0) {
            card.classList.add('has-progress');
        }

        if (item.top10) {
            const top10Badge = document.createElement('div');
            top10Badge.className = 'badge-top10';
            top10Badge.innerHTML = '<span class="top">TOP</span><span class="number">10</span>';
            card.appendChild(top10Badge);
        }

        if (item.badge) {
            const bottomBadge = document.createElement('div');
            bottomBadge.className = `badge-bottom ${item.badgeColor === 'red' ? 'red' : 'white'}`;
            bottomBadge.textContent = item.badge;
            card.appendChild(bottomBadge);
        }

        const img = document.createElement('img');
        img.src = item.img;
        img.alt = 'Movie cover';

        const iframe = document.createElement('iframe');
        iframe.frameBorder = '0';
        iframe.allow = 'autoplay; encrypted-media';

        const videoId = getYouTubeId(item.youtube);

        card.appendChild(iframe);
        card.appendChild(img);

        const ageBadge = getRandomAgeBadge();

        const details = document.createElement('div');
        details.className = 'card-details';
        details.innerHTML = `
            <div class="details-buttons">
                <div class="left-buttons">
                    <button class="btn-icon btn-play-icon"><i class="fas fa-play" style="margin-left:2px;"></i></button>
                    ${item.progress ? '<button class="btn-icon"><i class="fas fa-check"></i></button>' : '<button class="btn-icon"><i class="fas fa-plus"></i></button>'}
                    <button class="btn-icon"><i class="fas fa-thumbs-up"></i></button>
                </div>
                <div class="right-buttons">
                    <button class="btn-icon"><i class="fas fa-chevron-down"></i></button>
                </div>
            </div>
            <div class="details-info">
                <span class="match-score">${getRandomMatchScore()}% relevante</span>
                <span class="age-badge ${ageBadge.class}">${ageBadge.text}</span>
                <span class="duration">${getRandomDuration(item.top10 || (typeof item.progress === 'number' && item.progress > 0))}</span>
                <span class="resolution">HD</span>
            </div>
            <div class="details-tags">
                <span>Empolgante</span>
                <span>Animação</span>
                <span>Ficção</span>
            </div>
        `;

        card.appendChild(details);

        if (item.progress) {
            const pbContainer = document.createElement('div');
            pbContainer.className = 'progress-bar-container';
            const pbValue = document.createElement('div');
            pbValue.className = 'progress-value';
            pbValue.style.width = `${item.progress}%`;
            pbContainer.appendChild(pbValue);
            card.appendChild(pbContainer);
        }

        let playTimeout;
        card.addEventListener('mouseenter', () => {
            const rect = card.getBoundingClientRect();
            const windowWidth = window.innerWidth;

            if (rect.left < 100) card.classList.add('origin-left');
            else if (rect.right > windowWidth - 100) card.classList.add('origin-right');

            playTimeout = setTimeout(() => {
                iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}`;
                iframe.classList.add('playing');
                img.classList.add('playing-video');
            }, 600);
        });

        card.addEventListener('mouseleave', () => {
            clearTimeout(playTimeout);
            iframe.classList.remove('playing');
            img.classList.remove('playing-video');
            iframe.src = '';
            card.classList.remove('origin-left');
            card.classList.remove('origin-right');
        });

        return card;
    }

    function createCarousel(category) {
        const section = document.createElement('div');
        section.className = 'slider-section';

        const header = document.createElement('div');
        header.className = 'slider-header';

        const title = document.createElement('h2');
        title.className = 'slider-title';
        title.innerText = category.title;

        const indicators = document.createElement('div');
        indicators.className = 'slider-indicators';

        header.appendChild(title);
        header.appendChild(indicators);
        section.appendChild(header);

        const row = document.createElement('div');
        row.className = 'movie-row';

        category.items.forEach(item => row.appendChild(createCard(item)));

        section.appendChild(row);
        return section;
    }

    const categories = [
        {
            title: 'Épicos',
            items: [
                { img: 'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg', top10: true, badge: 'Clássico', badgeColor: 'red', progress: 0, youtube: 'https://www.youtube.com/watch?v=bLvqoHBptjg' },
                { img: 'https://aventurasnahistoria.com.br/wp-content/uploads/entretenimento/gladiador_2_VvnGVes.jpg', progress: 0, youtube: 'https://www.youtube.com/watch?v=cXg62-t8BWs' },
                { img: 'https://i.ytimg.com/vi/OQgySPQ5M3Y/maxresdefault.jpg', progress: 0, youtube: 'https://www.youtube.com/watch?v=zckJCxYxn1g' },
                { img: 'https://ingresso-a.akamaihd.net/img/cinema/cartaz/14413-destaque.jpg', progress: 0, youtube: 'https://www.youtube.com/watch?v=a06zxOyQrAs' }
            ]
        },
        {
            title: 'Séries',
            items: [
                { img: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop', top10: true, badge: 'Nova temporada', badgeColor: 'red', youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' },
                { img: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop', top10: true, youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' },
                { img: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop', badge: 'Novo episódio', badgeColor: 'red', youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' },
                { img: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop', badge: 'Novidade', badgeColor: 'red', youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' }
            ]
        },
        {
            title: 'Para maratonar',
            items: [
                { img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop', top10: true, youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' },
                { img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop', top10: true, badge: 'Novidade', badgeColor: 'red', youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' },
                { img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop', top10: true, badge: 'Novo episódio', badgeColor: 'red', youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' },
                { img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop', top10: true, badge: 'Novo episódio', badgeColor: 'red', youtube: 'https://www.youtube.com/watch?v=wLo9bfgla4k' }
            ]
        }
    ];

    document.addEventListener('DOMContentLoaded', () => {
        const nomePerfil = localStorage.getItem('perfilAtivoNome');
        const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');

        if (nomePerfil && kidsLink) kidsLink.textContent = nomePerfil;
        if (imagemPerfil && profileIcon) profileIcon.src = imagemPerfil;
        if (!nomePerfil && kidsLink) kidsLink.textContent = 'Seu nome';
        if (!imagemPerfil && profileIcon) profileIcon.src = 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png';

        const container = document.getElementById('main-content');
        if (container) {
            categories.forEach(category => container.appendChild(createCarousel(category)));
        }
    });
})();