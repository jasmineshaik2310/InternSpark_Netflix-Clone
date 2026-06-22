// ===== ALL 40 MOVIES WITH IMAGE URLs =====
const movieData = {
    trending: [
        { title: 'Stranger Things', year: '2022', rating: '8.7', img: 'https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg', desc: 'When a young boy vanishes, a small town uncovers a mystery.' },
        { title: 'Wednesday', year: '2022', rating: '8.5', img: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg', desc: 'Wednesday Addams\' years at Nevermore Academy.' },
        { title: 'The Witcher', year: '2023', rating: '8.2', img: 'https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg', desc: 'Geralt of Rivia, a mutated monster-hunter for hire.' },
        { title: 'Money Heist', year: '2021', rating: '8.3', img: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg', desc: 'The Professor plans the biggest heist in history.' },
        { title: 'Squid Game', year: '2021', rating: '8.0', img: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', desc: 'Players compete in deadly children\'s games.' },
        { title: 'The Crown', year: '2023', rating: '8.6', img: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg', desc: 'The reign of Queen Elizabeth II.' },
    ],
    popular: [
        { title: 'Extraction 2', year: '2023', rating: '7.5', img: 'https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg', desc: 'Tyler Rake is back for another extraction mission.' },
        { title: 'The Gray Man', year: '2022', rating: '6.9', img: 'https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzEH.jpg', desc: 'The CIA\'s top asset becomes a target.' },
        { title: 'Red Notice', year: '2021', rating: '6.3', img: 'https://image.tmdb.org/t/p/w500/lAXONuqg41NwUMuzMiFvicDET9Y.jpg', desc: 'An FBI profiler pursues a wanted art thief.' },
        { title: 'Don\'t Look Up', year: '2021', rating: '7.2', img: 'https://image.tmdb.org/t/p/w500/th4E1yqsE8DGpAseLiUrI60Hf8V.jpg', desc: 'Astronomers warn about a comet destroying Earth.' },
        { title: 'The Kissing Booth', year: '2021', rating: '5.8', img: 'https://image.tmdb.org/t/p/w500/7Dktk2ST6aL8h9Oe5rpk903VLhx.jpg', desc: 'A high school love triangle.' },
        { title: 'The Harder They Fall', year: '2021', rating: '6.9', img: 'https://image.tmdb.org/t/p/w500/su9WzL7lwUZPhjH6eZByAYFx2US.jpg', desc: 'An outlaw reunites his gang for revenge.' },
    ],
    topRated: [
        { title: 'Breaking Bad', year: '2013', rating: '9.5', img: 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg', desc: 'A teacher turns to manufacturing meth.' },
        { title: 'The Dark Knight', year: '2008', rating: '9.0', img: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', desc: 'Batman faces the Joker.' },
        { title: 'Inception', year: '2010', rating: '8.8', img: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg', desc: 'A thief steals secrets through dreams.' },
        { title: 'The Godfather', year: '1972', rating: '9.2', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', desc: 'The aging patriarch of a crime dynasty.' },
        { title: 'The Shawshank Redemption', year: '1994', rating: '9.3', img: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', desc: 'Two imprisoned men find redemption.' },
        { title: 'Fight Club', year: '1999', rating: '8.8', img: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', desc: 'An underground fight club evolves.' },
        { title: 'Interstellar', year: '2014', rating: '8.6', img: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', desc: 'Explorers travel through a wormhole.' }
    ],
    newReleases: [
        { title: 'Dune: Part Two', year: '2024', rating: '8.5', img: 'https://image.tmdb.org/t/p/w500/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg', desc: 'Paul Atreides continues his journey.' },
        { title: 'Oppenheimer', year: '2023', rating: '8.4', img: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg', desc: 'The story of the atomic bomb.' },
        { title: 'The Harder They Fall', year: '2021', rating: '6.9', img: 'https://image.tmdb.org/t/p/w500/su9WzL7lwUZPhjH6eZByAYFx2US.jpg', desc: 'An outlaw reunites his gang for revenge.' },
        { title: 'Money Heist', year: '2021', rating: '8.3', img: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg', desc: 'The Professor plans the biggest heist in history.' },
        { title: 'Barbie', year: '2023', rating: '7.2', img: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', desc: 'Barbie and Ken travel to the real world.' },
        { title: 'Killers of the Flower Moon', year: '2023', rating: '7.8', img: 'https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg', desc: 'The Osage people are murdered in Oklahoma.' },
        { title: 'American Fiction', year: '2023', rating: '7.5', img: 'https://m.media-amazon.com/images/M/MV5BZDNjMGYzMzUtZDE2Ni00N2I3LWFmMjQtNjNhMzhiZWY0N2YxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', desc: 'A novelist pens a satirical book.' }
    ],
    watchAgain: [
        { title: 'The Irishman', year: '2019', rating: '7.9', img: 'https://image.tmdb.org/t/p/w500/mbm8k3GFhXS0ROd9AD1gqYbIFbM.jpg', desc: 'An aging hitman recalls his past.' },
        { title: 'Marriage Story', year: '2019', rating: '7.9', img: 'https://image.tmdb.org/t/p/w500/pZekG6xabTmZxjmYw10wN84Hp8d.jpg', desc: 'A couple navigates the divorce process.' },
        { title: 'The Trial of the Chicago 7', year: '2020', rating: '7.8', img: 'https://image.tmdb.org/t/p/w500/ahf5cVdooMAlDRiJOZQNuLqa1Is.jpg', desc: 'Seven people on trial for conspiracy.' },
        { title: 'Squid Game', year: '2021', rating: '8.0', img: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', desc: 'Players compete in deadly children\'s games.' },
        { title: 'The Power of the Dog', year: '2021', rating: '6.9', img: 'https://image.tmdb.org/t/p/w500/kEy48iCzGnp0ao1cZbNeWR6yIhC.jpg', desc: 'A rancher torments his brother\'s wife.' },
        { title: 'Tick, Tick... Boom!', year: '2021', rating: '7.5', img: 'https://image.tmdb.org/t/p/w500/DPmfcuR8fh8ROYXgdjrAjSGA0o.jpg', desc: 'A composer faces the pressure of success.' },
    ]
};

// ===== CREATE MOVIE CARD =====
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const colors = ['#e50914', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffd93d', '#6c5ce7', '#fd79a8'];
    const colorIndex = movie.title.length % colors.length;
    const bgColor = colors[colorIndex];
    
    const fallbackImg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='124' viewBox='0 0 200 124'%3E%3Crect width='200' height='124' fill='${bgColor.replace('#', '%23')}'/%3E%3Ctext x='50%25' y='50%25' font-family='Inter' font-size='14' fill='white' text-anchor='middle' dy='.3em' font-weight='bold'%3E${movie.title.substring(0, 15)}%3C/text%3E%3C/svg%3E`;
    
    card.innerHTML = `
        <img src="${movie.img}" alt="${movie.title}" loading="lazy" onerror="this.src='${fallbackImg}'" />
        <div class="card-overlay">
            <button class="overlay-btn play-btn" data-title="${movie.title}" data-year="${movie.year}" data-rating="${movie.rating}" data-img="${movie.img}" data-desc="${movie.desc}">
                <i class="fas fa-play"></i>
            </button>
            <button class="overlay-btn"><i class="fas fa-plus"></i></button>
            <button class="overlay-btn info-btn" data-title="${movie.title}" data-year="${movie.year}" data-rating="${movie.rating}" data-img="${movie.img}" data-desc="${movie.desc}">
                <i class="fas fa-ellipsis-h"></i>
            </button>
        </div>
        <div class="movie-info">
            <h4>${movie.title}</h4>
            <div class="movie-meta">
                <span>${movie.year}</span>
                <span><i class="fas fa-star"></i> ${movie.rating}</span>
            </div>
        </div>
    `;
    
    const playBtn = card.querySelector('.play-btn');
    const infoBtn = card.querySelector('.info-btn');
    
    playBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        openModal(this.dataset.title, this.dataset.year, this.dataset.rating, this.dataset.img, this.dataset.desc);
    });
    
    infoBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        openModal(this.dataset.title, this.dataset.year, this.dataset.rating, this.dataset.img, this.dataset.desc);
    });
    
    return card;
}

// ===== MODAL FUNCTIONS =====
function openModal(title, year, rating, img, desc) {
    const modal = document.getElementById('movieModal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalYear').textContent = year;
    document.getElementById('modalRating').textContent = '⭐ ' + rating;
    document.getElementById('modalDesc').textContent = desc || 'No description available.';
    document.getElementById('modalPoster').innerHTML = `<img src="${img}" alt="${title}" />`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('movieModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===== POPULATE ROWS =====
function populateRow(rowId, movies) {
    const container = document.getElementById(rowId);
    if (!container) return;
    container.innerHTML = '';
    movies.forEach(movie => {
        container.appendChild(createMovieCard(movie));
    });
}

// ===== SCROLL CONTROLS =====
document.querySelectorAll('.row-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const rowId = this.dataset.row;
        const container = document.getElementById(rowId);
        if (!container) return;
        const dir = this.classList.contains('scroll-left') ? -1 : 1;
        container.scrollBy({ left: dir * 200, behavior: 'smooth' });
    });
});

// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hide'), 600);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== ACTIVE NAV =====
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== MODAL CLOSE =====
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('movieModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
});

// ===== SEARCH =====
const searchInput = document.querySelector('.search-input');
searchInput.addEventListener('keyup', function(e) {
    const query = this.value.toLowerCase().trim();
    if (e.key === 'Enter' && query) {
        const allMovies = [
            ...movieData.trending,
            ...movieData.popular,
            ...movieData.topRated,
            ...movieData.newReleases,
            ...movieData.watchAgain
        ];
        const results = allMovies.filter(m => m.title.toLowerCase().includes(query));
        if (results.length > 0) {
            alert(`Found ${results.length} results for "${query}":\n${results.map(m => m.title).join('\n')}`);
        } else {
            alert(`No results found for "${query}"`);
        }
    }
});

// ===== KEYBOARD NAV =====
document.addEventListener('keydown', function(e) {
    const activeRow = document.querySelector('.row-scroll:hover');
    if (!activeRow) return;
    if (e.key === 'ArrowRight') {
        activeRow.scrollBy({ left: 200, behavior: 'smooth' });
        e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
        activeRow.scrollBy({ left: -200, behavior: 'smooth' });
        e.preventDefault();
    }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    Object.entries({
        trendingRow: movieData.trending,
        popularRow: movieData.popular,
        topRatedRow: movieData.topRated,
        newReleasesRow: movieData.newReleases,
        watchAgainRow: movieData.watchAgain
    }).forEach(([id, movies]) => populateRow(id, movies));
    
    console.log('🎬 Netflix Clone Loaded Successfully!');
    console.log('📺 40 movies loaded with posters!');
});