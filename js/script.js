// ===========================================
// THEME TOGGLE (Persistent)
// ===========================================

const themeToggle = document.querySelector(".theme-toggle");

// Apply saved theme when page loads
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

    });

}



// ===========================================
// GENRE FILTER
// ===========================================

const filterButtons = document.querySelectorAll(".genre-opt");
const artistCards = document.querySelectorAll(".artist-card");

if (filterButtons.length > 0) {

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            const filter = button.dataset.filter;

            artistCards.forEach(card => {

                if (filter === "all" || card.dataset.genre === filter) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });

}

// ===========================================
// HERO  HOME PAGE SLIDER
// ===========================================

const heroImage = document.getElementById("hero-slider-image");

if (heroImage) {

    const heroName = document.getElementById("hero-slider-name");
    const heroGenre = document.getElementById("hero-slider-genre");
    const heroDots = document.querySelectorAll(".hero-dot");

    const heroArtists = [

{
    name:"Alan Walker",
    genre:"EDM",
    image:"ArtistsBanners/Alan-banner.jpg"
},

{
    name:"Arctic Monkeys",
    genre:"Rock",
    image:"ArtistsBanners/artic-banner.jpg"
},

{
    name:"Billie Eilish",
    genre:"Alternative Pop",
    image:"ArtistsBanners/billie-banner.jpg"
},

{
    name:"Eminem",
    genre:"Hip-Hop",
    image:"ArtistsBanners/eminem-banner.jpg"
},

{
    name:"Jennie",
    genre:"K-Pop",
    image:"ArtistsBanners/jennie-banner.jpg"
},

{
    name:"Justin Bieber",
    genre:"Pop",
    image:"ArtistsBanners/justin-banner.jpg"
},

{
    name:"Michael Jackson",
    genre:"Pop",
    image:"ArtistsBanners/mj-banner.jpg"
},

{
    name:"Selena Gomez",
    genre:"Pop",
    image:"ArtistsBanners/selena-banner.jpg"
},

{
    name:"Taylor Swift",
    genre:"Pop",
    image:"ArtistsBanners/swift-banner.jpg"
},

{
    name:"The Weeknd",
    genre:"Pop • R&B",
    image:"ArtistsBanners/weeknd-banner.jpeg"
}

];

    let current = 0;

    function showHero(index) {

        heroImage.style.opacity = 0;

        setTimeout(() => {

            heroImage.src = heroArtists[index].image;
            heroName.textContent = heroArtists[index].name;
            heroGenre.textContent = heroArtists[index].genre;

            heroImage.style.opacity = 1;

        }, 250);

        heroDots.forEach(dot => dot.classList.remove("active"));
        heroDots[index].classList.add("active");

    }

    setInterval(() => {

        current++;

        if (current >= heroArtists.length) {

            current = 0;

        }

        showHero(current);

    }, 3000);

}


// ===========================================
// TRENDING ARTISTS SLIDER
// ===========================================

const sliderImage = document.getElementById("slider-image");

if (sliderImage) {

    const sliderName = document.getElementById("slider-name");
    const sliderGenre = document.getElementById("slider-genre");
    const sliderLink = document.getElementById("slider-link");
    const dots = document.querySelectorAll(".dot");

    const artists = [

        {
            name: "The Weeknd",
            genre: "Pop • R&B",
            image: "assets/weeknd-banner.jpeg",
            link: "artist.html?artist=weeknd"
        },

        {
            name: "Taylor Swift",
            genre: "Pop",
            image: "assets/taylor-banner.jpeg",
            link: "artist.html?artist=taylor"
        },

        {
            name: "Travis Scott",
            genre: "Hip-Hop",
            image: "assets/travis-banner.jpeg",
            link: "artist.html?artist=travis_scott"
        },

        {
            name: "Lana Del Rey",
            genre: "Alternative Pop",
            image: "assets/lana-banner.jpeg",
            link: "artist.html?artist=lana"
        },

        {
            name: "Justin Bieber",
            genre: "Pop",
            image: "assets/justin-banner.jpeg",
            link: "artist.html?artist=justin"
        },

        {
            name: "Billie Eilish",
            genre: "Alternative Pop",
            image: "assets/billie-banner.jpeg",
            link: "artist.html?artist=billie"
        }

    ];

    let current = 0;

    function showSlide(index) {

        sliderImage.style.opacity = 0;

        setTimeout(() => {

            sliderImage.src = artists[index].image;
            sliderName.textContent = artists[index].name;
            sliderGenre.textContent = artists[index].genre;
            sliderLink.href = artists[index].link;

            sliderImage.style.opacity = 1;

        }, 250);

        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");

    }

    setInterval(() => {

        current++;

        if (current >= artists.length) current = 0;

        showSlide(current);

    },4000);

}

// ===================================
// LOAD ARTIST
// ===================================

const params = new URLSearchParams(window.location.search);

const artistId = params.get("artist");

let artist = null;

if (artistId) {

    artist = artistDatabase[artistId];

    if (artist) {

        document.getElementById("artist-name").textContent =
            artist.name;

        document.getElementById("artist-genre").textContent =
            artist.genre;

        document.getElementById("artist-listeners").textContent =
            artist.monthlyListeners + " Monthly Listeners";

        document.getElementById("artist-banner-img").src =
            artist.banner;

    }

}
// ===================================
// LOAD SONGS
// ===================================

const songsContainer = document.getElementById("songs-container");
    if (artist && songsContainer) {

        artist.songs.forEach((song, index) => {

            songsContainer.innerHTML += `

                <div class="song-card">

                    <span>${index + 1}. ${song.title}</span>

                    <div class="song-buttons">

                        <a href="${song.youtube}" target="_blank">

                            <button class="youtube-btn">

                                ▶ YouTube

                            </button>

                        </a>

                        <a href="${song.spotify}" target="_blank">

                            <button class="spotify-btn">

                                🎧 Spotify

                            </button>

                        </a>

                    </div>

                </div>

            `;

        });

    }


// ===========================================
// LOAD ALBUMS
// ===========================================

const albumsContainer = document.getElementById("albums-container");

if (artist && albumsContainer) {

    albumsContainer.innerHTML = "";

    artist.albums.forEach(album => {

        albumsContainer.innerHTML += `

            <a href="${album.link}" target="_blank" class="album-card">

                <img src="${album.image}" alt="${album.name}">

                <h3>${album.name}</h3>

            </a>

        `;

    });

}

// ===========================================
// LOAD SIMILAR ARTISTS
// ===========================================

const similarContainer = document.getElementById("similar-container");

if (artist && similarContainer) {

    artist.similar.forEach(similarArtist => {

        similarContainer.innerHTML += `

        <a href="artist.html?artist=${similarArtist.id}" class="similar-card">

            <img src="${similarArtist.image}" alt="${similarArtist.name}">

            <h3>${similarArtist.name}</h3>

        </a>

        `;

    });

}

// ===========================================
// LIVE SEARCH
// ===========================================

const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.trim().toLowerCase();

        searchResults.innerHTML = "";

        if (value === "") {

            searchResults.style.display = "none";
            return;

        }

        Object.entries(artistDatabase).forEach(([id, artist]) => {

            if (artist.name.toLowerCase().includes(value)) {

                searchResults.innerHTML += `

                <div class="search-item" data-id="${id}">

                    <img src="${artist.profile}" alt="${artist.name}">

                    <div class="search-info">

                        <h4>${artist.name}</h4>

                        <p>${artist.genre}</p>

                    </div>

                </div>

                `;

            }

        });

        searchResults.style.display =
            searchResults.innerHTML ? "block" : "none";

        document.querySelectorAll(".search-item").forEach(item => {

           item.onclick = () => {

                searchInput.value = "";
                searchResults.innerHTML = "";
                searchResults.style.display = "none";

                window.location.href =
                    `artist.html?artist=${item.dataset.id}`;

            };

        });

    });

// ===========================================
// SEARCH USING ENTER KEY
// ===========================================

if (searchInput) {

    searchInput.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {

            const firstResult = document.querySelector(".search-item");

            if (firstResult) {

                firstResult.click();

            }

        }

    });

}

    

}



// ======================================
// CLOSE SEARCH WHEN CLICKING OUTSIDE
// ======================================

document.addEventListener("click", (e) => {

    const searchBox = document.querySelector(".search-box") ||
                    document.querySelector(".search-large");

    if (searchBox && !searchBox.contains(e.target)) {

        searchResults.style.display = "none";

    }

});


// ===========================================
// FOLLOW BUTTON
// ===========================================

const followBtn = document.querySelector(".follow-btn");

if (followBtn) {

    followBtn.addEventListener("click", () => {

        if (followBtn.textContent.trim() === "Follow") {

            followBtn.textContent = "✓ Following";
            followBtn.style.background = "#16a34a";   // Green

        } else {

            followBtn.textContent = "Follow";
            followBtn.style.background = "#B20710";   // Netflix Red

        }

    });

}