
const movies = [
    {
        title: "Dark Horizon",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
        genre: "Adventure",
        year: "2026",
        description: "An incredible journey through an unknown world."
    },
    {
        title: "The Lost World",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=500",
        genre: "Fantasy",
        year: "2025",
        description: "A mysterious world hides secrets waiting to be discovered."
    },
    {
        title: "Beyond Space",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500",
        genre: "Sci-Fi",
        year: "2026",
        description: "Humanity travels beyond the boundaries of space."
    },
    {
        title: "Midnight City",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
        genre: "Thriller",
        year: "2025",
        description: "A city where nothing is what it seems."
    },
    {
        title: "Wild Earth",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=500",
        genre: "Documentary",
        year: "2026",
        description: "Discover the beauty of the natural world."
    },
    {
        title: "The Ocean",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
        genre: "Drama",
        year: "2025",
        description: "A beautiful story set across the ocean."
    },
    {
        title: "Golden Dreams",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=500",
        genre: "Drama",
        year: "2026",
        description: "A story about dreams, friendship and ambition."
    }
];

let myList = [];

// CREATE MOVIE CARDS

function createMovieCard(movie, index, showNumber = false) {

    const card = document.createElement("div");

    card.className = "movie-card";

    card.innerHTML = `

        ${showNumber ? `<span class="top-number">${index + 1}</span>` : ""}

        <img src="${movie.image}" alt="${movie.title}">

        <div class="card-overlay">

            <h3>${movie.title}</h3>

            <p>${movie.year} • ${movie.genre}</p>

            <div class="card-actions">

                <button onclick="playMovie(event)">▶</button>

                <button onclick="toggleList('${movie.title}', event)">+</button>

                <button onclick="showDetails('${movie.title}', event)">ⓘ</button>

            </div>

        </div>
    `;

    card.addEventListener("click", () => {
        showDetails(movie.title);
    });

    return card;
}


// DISPLAY MOVIES

function displayMovies(elementId, movieList, showNumber = false) {

    const container = document.getElementById(elementId);

    container.innerHTML = "";

    movieList.forEach((movie, index) => {

        container.appendChild(
            createMovieCard(movie, index, showNumber)
        );

    });

}

displayMovies("trendingRow", movies);

displayMovies("topRow", movies, true);

displayMovies("popularRow", [...movies].reverse());

displayMovies("seriesRow", movies.slice(2));

displayMovies("continueRow", movies.slice(0, 4));


// SEARCH MOVIES

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const search = this.value.toLowerCase();

    const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(search)
    );

    displayMovies("popularRow", filtered);

});


// MY LIST

function toggleList(title, event) {

    if (event) event.stopPropagation();

    const movie = movies.find(m => m.title === title);

    if (!movie) return;

    const exists = myList.some(m => m.title === title);

    if (exists) {

        myList = myList.filter(m => m.title !== title);

    } else {

        myList.push(movie);

    }

    displayMovies("myListRow", myList);

}


// MOVIE DETAILS

function showDetails(title, event) {

    if (event) event.stopPropagation();

    const movie = movies.find(m => m.title === title);

    if (!movie) return;

    document.getElementById("modalTitle").textContent = movie.title;

    document.getElementById("modalDescription").textContent =
        movie.description;

    document.getElementById("modalImage").src = movie.image;

    document.getElementById("movieModal").style.display = "flex";

}


// CLOSE MODAL

function closeModal() {

    document.getElementById("movieModal").style.display = "none";

}


// PLAY BUTTON

function playMovie(event) {

    if (event) event.stopPropagation();

    alert("Welcome to StreamFlix! This is a portfolio demo.");

}


// CLOSE MODAL WHEN CLICKING OUTSIDE

document.getElementById("movieModal").addEventListener("click", function(e) {

    if (e.target === this) {
        closeModal();
    }

});


// ESCAPE KEY

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {
        closeModal();
    }

});
