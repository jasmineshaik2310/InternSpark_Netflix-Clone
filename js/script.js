// ===== ALL MOVIES WITH CORRECT PATHS =====
const movieData = {
    // ===== 🔥 TELUGU BLOCKBUSTERS (8) =====
    teluguBlockbusters: [
        { 
            title: 'Durandhar', 
            year: '2024', 
            rating: '8.2', 
            img: 'assets/images/durandhar.jpg', 
            desc: 'A high-octane action thriller about a fearless warrior who takes on an evil empire.' 
        },
        { 
            title: 'RRR', 
            year: '2022', 
            rating: '8.8', 
            img: 'assets/images/rrr.jpg', 
            desc: 'A fearless revolutionary and an officer join forces to save their country from British colonial rule.' 
        },
        { 
            title: 'Baahubali: The Beginning', 
            year: '2015', 
            rating: '8.3', 
            img: 'assets/images/baahubali1.jpg', 
            desc: 'A man with a mysterious past is raised in a remote kingdom and discovers his true destiny.' 
        },
        { 
            title: 'Baahubali 2: The Conclusion', 
            year: '2017', 
            rating: '8.6', 
            img: 'assets/images/baahubali2.jpg', 
            desc: 'The battle for the kingdom of Mahishmati continues as Amarendra Baahubali\'s son takes revenge.' 
        },
        { 
            title: 'Salaar', 
            year: '2023', 
            rating: '8.4', 
            img: 'assets/images/salaar.jpg', 
            desc: 'A gang leader from a dystopian city forms an alliance with his friend to save the city.' 
        },
        { 
            title: 'Pushpa: The Rise', 
            year: '2021', 
            rating: '8.0', 
            img: 'assets/images/pushpa.jpg', 
            desc: 'A laborer rises through the ranks of a red sandalwood smuggling syndicate.' 
        },
        { 
            title: 'Kalki 2898 AD', 
            year: '2024', 
            rating: '8.6', 
            img: 'assets/images/kalki.jpg', 
            desc: 'A modern-day avatar of Vishnu travels to the future to save humanity from destruction.' 
        },
        { 
            title: 'Devara: Part 1', 
            year: '2024', 
            rating: '8.3', 
            img: 'assets/images/devara.jpg', 
            desc: 'A fearless leader takes on a powerful enemy to protect his people and their land.' 
        }
    ],
    // ===== ⭐ POPULAR TELUGU =====
    popular: [
        { 
            title: 'Hi Nanna', 
            year: '2023', 
            rating: '8.2', 
            img: 'assets/images/hinanna.jpg', 
            desc: 'A single father, his daughter, and a woman who enters their lives - a heartwarming story.' 
        },
        { 
            title: 'Lucky Baskhar', 
            year: '2024', 
            rating: '8.1', 
            img: 'assets/images/luckybaskhar.jpg', 
            desc: 'A middle-class banker finds himself in a situation that changes his life forever.' 
        },
        { 
            title: 'Sita Ramam', 
            year: '2022', 
            rating: '8.5', 
            img: 'assets/images/sitaramam.jpg', 
            desc: 'An orphan soldier receives letters from a woman he doesn\'t know, leading to a beautiful love story.' 
        },
        { 
            title: 'Jersey', 
            year: '2019', 
            rating: '8.6', 
            img: 'assets/images/jersey.jpg', 
            desc: 'A failed cricketer decides to make a comeback at the age of 36 to fulfill his son\'s wish.' 
        },
        { 
            title: 'Mahanati', 
            year: '2018', 
            rating: '8.8', 
            img: 'assets/images/mahanati.jpg', 
            desc: 'The biopic of legendary actress Savitri, showcasing her rise to fame and personal struggles.' 
        },
        { 
            title: 'Eega', 
            year: '2012', 
            rating: '8.7', 
            img: 'assets/images/eega.jpg', 
            desc: 'A murdered man is reincarnated as a fly and seeks revenge against his killer who is targeting his lover.' 
        },
        { 
            title: 'Rangasthalam', 
            year: '2018', 
            rating: '8.4', 
            img: 'assets/images/rangasthalam.jpg', 
            desc: 'A hearing-impaired man returns to his village and gets caught up in a power struggle.' 
        },
        { 
            title: 'Ala Vaikunthapurramuloo', 
            year: '2020', 
            rating: '7.8', 
            img: 'assets/images/alavaikunthapurramuloo.jpg', 
            desc: 'A successful businessman discovers shocking truths about his past and his identity.' 
        }
    ],
    // ===== 🏆 TOP RATED TELUGU =====
    topRated: [
        { 
            title: 'Hanu-Man', 
            year: '2024', 
            rating: '8.1', 
            img: 'assets/images/hanuman.jpg', 
            desc: 'A young man from a village discovers he has the powers of Lord Hanuman.' 
        },
        { 
            title: 'Agent Sai Srinivasa Athreya', 
            year: '2019', 
            rating: '8.5', 
            img: 'assets/images/agentsai.jpg', 
            desc: 'A detective with a unique style investigates a series of mysterious deaths in his city.' 
        },
        { 
            title: 'C/o Kancharapalem', 
            year: '2018', 
            rating: '8.7', 
            img: 'assets/images/kancharapalem.jpg', 
            desc: 'The lives of four people in a small town are intertwined through love, loss, and redemption.' 
        },
        { 
            title: 'Mathu Vadalara', 
            year: '2019', 
            rating: '8.3', 
            img: 'assets/images/mathuvadalara.jpg', 
            desc: 'A salesman gets caught in a web of crime and comedy after a night of misadventures.' 
        },
        { 
            title: 'Brochevarevarura', 
            year: '2019', 
            rating: '8.4', 
            img: 'assets/images/brochevarevarura.jpg', 
            desc: 'Three friends plan a heist to solve their financial problems but things go hilariously wrong.' 
        },
        { 
            title: 'Pelli Choopulu', 
            year: '2016', 
            rating: '8.6', 
            img: 'assets/images/pellichoopulu.jpg', 
            desc: 'Two strangers with different dreams meet and inspire each other to chase their goals.' 
        },
        { 
            title: '35 Chinna Katha Kaadu', 
            year: '2024', 
            rating: '8.2', 
            img: 'assets/images/35chinnakatha.jpg', 
            desc: 'A heartwarming story about a young boy\'s dreams and his journey to achieve them.' 
        }
    ],
    // ===== 🆕 NEW RELEASES (Hindi + Telugu) =====
    newReleases: [
        { 
            title: 'Stree 2', 
            year: '2024', 
            rating: '8.1', 
            img: 'assets/images/stree2.jpg', 
            desc: 'The sequel to the horror-comedy Stree, featuring more laughs and scares.' 
        },
        { 
            title: 'Chhaava', 
            year: '2024', 
            rating: '8.3', 
            img: 'assets/images/chhaava.jpg', 
            desc: 'A historical drama based on the life of the Maratha warrior king Chhatrapati Sambhaji Maharaj.' 
        },
        { 
            title: 'Bhool Bhulaiyaa 3', 
            year: '2024', 
            rating: '7.8', 
            img: 'assets/images/bhoolbhulaiyaa3.jpg', 
            desc: 'The third installment of the horror-comedy franchise, with new mysteries and laughs.' 
        },
        { 
            title: 'Singham Again', 
            year: '2024', 
            rating: '7.9', 
            img: 'assets/images/singhamagain.jpg', 
            desc: 'The latest installment in the Singham franchise, with more action and drama.' 
        },
        { 
            title: 'Committee Kurrollu', 
            year: '2024', 
            rating: '7.5', 
            img: 'assets/images/committeekurrollu.jpg', 
            desc: 'A group of friends navigate through college life, love, and friendships.' 
        },
        { 
            title: '35 Chinna Katha Kaadu', 
            year: '2024', 
            rating: '8.2', 
            img: 'assets/images/35chinnakatha.jpg', 
            desc: 'A heartwarming story about a young boy\'s dreams and his journey to achieve them.' 
        },
        { 
            title: 'KA', 
            year: '2024', 
            rating: '7.9', 
            img: 'assets/images/ka.jpg', 
            desc: 'A thrilling drama about a mysterious character and his journey through the dark underworld.' 
        }
    ],
    // ===== 🔄 WATCH IT AGAIN (Telugu + Hindi) =====
    watchAgain: [
        { 
            title: 'Yem Maya Chesave', 
            year: '2010', 
            rating: '7.6', 
            img: 'assets/images/yemmaya.jpg', 
            desc: 'A beautiful love story about two strangers who meet and fall in love, facing challenges along the way.' 
        },
        { 
            title: 'Varudu Kaavalenu', 
            year: '2020', 
            rating: '7.2', 
            img: 'assets/images/varudukaavalenu.jpg', 
            desc: 'A light-hearted romantic comedy about a woman who wants to get married and the complications that follow.' 
        },
        { 
            title: 'Jaya Janaki Nayaka', 
            year: '2017', 
            rating: '7.0', 
            img: 'assets/images/jayajanakinayaka.jpg', 
            desc: 'An action-packed love story about a man who goes to great lengths to protect the woman he loves.' 
        },
        { 
            title: 'Rarandoi Veduka Chuddam', 
            year: '2017', 
            rating: '7.1', 
            img: 'assets/images/rarandoivedukachuddam.jpg', 
            desc: 'A romantic entertainer about two people from different backgrounds who fall in love against all odds.' 
        },
        { 
            title: 'Drishyam 2', 
            year: '2022', 
            rating: '8.1', 
            img: 'assets/images/drishyam2.jpg', 
            desc: 'A gripping thriller about a man who goes to any lengths to protect his family.' 
        },
        { 
            title: 'Shershaah', 
            year: '2021', 
            rating: '8.3', 
            img: 'assets/images/shershaah.jpg', 
            desc: 'The inspiring true story of Captain Vikram Batra, a Kargil War hero.' 
        },
        { 
            title: 'Bajrangi Bhaijaan', 
            year: '2015', 
            rating: '8.0', 
            img: 'assets/images/bajrangibhaijaan.jpg', 
            desc: 'A man embarks on a journey to reunite a mute girl from Pakistan with her family.' 
        }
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
    
    let symbol = '';
    if (movieData.teluguBlockbusters.some(m => m.title === movie.title)) {
        symbol = '🔥';
    } else if (movieData.popular.some(m => m.title === movie.title)) {
        symbol = '⭐';
    } else if (movieData.topRated.some(m => m.title === movie.title)) {
        symbol = '🏆';
    } else if (movieData.newReleases.some(m => m.title === movie.title)) {
        symbol = '🆕';
    } else if (movieData.watchAgain.some(m => m.title === movie.title)) {
        symbol = '🔄';
    }
    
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
            <h4><span style="margin-right:6px;">${symbol}</span>${movie.title}</h4>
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

searchInput.addEventListener('input', function(e) {
    const query = this.value.toLowerCase().trim();
    const searchResultsContainer = document.getElementById('searchResults');
    
    if (query.length === 0) {
        if (searchResultsContainer) {
            searchResultsContainer.remove();
        }
        return;
    }
    
    const allMovies = [
        ...movieData.teluguBlockbusters,
        ...movieData.popular,
        ...movieData.topRated,
        ...movieData.newReleases,
        ...movieData.watchAgain
    ];
    
    const results = allMovies.filter(m => 
        m.title.toLowerCase().includes(query) ||
        m.year.includes(query) ||
        m.rating.toString().includes(query)
    );
    
    const oldContainer = document.getElementById('searchResults');
    if (oldContainer) {
        oldContainer.remove();
    }
    
    if (results.length === 0) return;
    
    const container = document.createElement('div');
    container.id = 'searchResults';
    container.style.cssText = `
        position: absolute;
        top: 50px;
        right: 0;
        background: #141414;
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px;
        padding: 10px;
        min-width: 300px;
        max-height: 400px;
        overflow-y: auto;
        z-index: 1001;
        box-shadow: 0 20px 40px rgba(0,0,0,0.8);
    `;
    
    results.slice(0, 10).forEach(movie => {
        const item = document.createElement('div');
        item.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 8px 12px;
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.3s;
        `;
        item.onmouseover = () => item.style.background = 'rgba(255,255,255,0.1)';
        item.onmouseout = () => item.style.background = 'transparent';
        item.onclick = () => {
            openModal(movie.title, movie.year, movie.rating, movie.img, movie.desc);
            container.remove();
            searchInput.value = '';
        };
        
        item.innerHTML = `
            <img src="${movie.img}" alt="${movie.title}" style="width:40px;height:60px;object-fit:cover;border-radius:4px;" />
            <div>
                <div style="font-weight:600;font-size:0.9rem;">${movie.title}</div>
                <div style="font-size:0.75rem;color:#b3b3b3;">${movie.year} ★ ${movie.rating}</div>
            </div>
        `;
        container.appendChild(item);
    });
    
    if (results.length > 10) {
        const viewAll = document.createElement('div');
        viewAll.style.cssText = `
            padding: 10px;
            text-align: center;
            color: #b3b3b3;
            font-size: 0.85rem;
            cursor: pointer;
            border-top: 1px solid rgba(255,255,255,0.1);
            margin-top: 5px;
        `;
        viewAll.textContent = `View all ${results.length} results`;
        viewAll.onclick = () => {
            alert(`Found ${results.length} results:\n${results.map(m => m.title).join('\n')}`);
            container.remove();
        };
        container.appendChild(viewAll);
    }
    
    const searchWrapper = document.querySelector('.search-wrapper');
    searchWrapper.style.position = 'relative';
    searchWrapper.appendChild(container);
});

searchInput.addEventListener('keyup', function(e) {
    if (e.key === 'Enter') {
        const query = this.value.toLowerCase().trim();
        if (query.length > 0) {
            const allMovies = [
                ...movieData.teluguBlockbusters,
                ...movieData.popular,
                ...movieData.topRated,
                ...movieData.newReleases,
                ...movieData.watchAgain
            ];
            const results = allMovies.filter(m => 
                m.title.toLowerCase().includes(query) ||
                m.year.includes(query) ||
                m.rating.toString().includes(query)
            );
            
            if (results.length > 0) {
                alert(`🔍 Found ${results.length} results for "${query}":\n\n${results.map((m, i) => `${i+1}. ${m.title} (${m.year}) ★ ${m.rating}`).join('\n')}`);
            } else {
                alert(`❌ No results found for "${query}"`);
            }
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
        teluguBlockbustersRow: movieData.teluguBlockbusters,
        popularRow: movieData.popular,
        topRatedRow: movieData.topRated,
        newReleasesRow: movieData.newReleases,
        watchAgainRow: movieData.watchAgain
    }).forEach(([id, movies]) => populateRow(id, movies));
    
    console.log('🎬 Netflix Clone Loaded Successfully!');
    console.log('📺 Telugu Blockbusters + Popular Telugu + Top Rated Telugu + New Releases (Hindi+Telugu) + Watch It Again loaded!');
    console.log('🔍 Search functionality enabled with symbols!');
});