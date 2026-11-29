// let data = (responce => respose.json);

// let search = document.getElementById("nav-bar__search");

const API_KEY = "19d01bc6";

const searchBar = document.querySelector("#searchForm");

const searchInput = document.querySelector("#search-movies");

const searchBtn = document.querySelector("#searchBtn");

const movieContainer = document.querySelector("#movie-results");

const resultsInfo = document.querySelector("#showing-results");

const filter = document.querySelector("#sort");

const fallbackPoster = "https://www.bing.com/th/id/OIP.kT0fi-y9cv2BxslRf1Y3hQAAAA?w=193&h=240&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2";

let movieResults = [];

filter.addEventListener("change", () => {
  const sortOption = filter.value;
    if (sortOption === "az") {
      sortMovies("az");
    }
    else if (sortOption === "oldest") {
      sortMovies("oldest");
    }
    else if (sortOption === "newest") {
      sortMovies("newest");
    }
  sortMovies(sortOption);
});

searchBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

function fetchMovies(searchTerm) {
  if (!searchTerm.trim()) {
    movieContainer.innerHTML = "";
    movieResults = [];
    resultsInfo.innerHTML = "";
    return;
  }


  showResults(searchTerm);

  movieContainer.innerHTML = `<div class="loading">
    <div class="spinner"></div>
    <p>Searching for movies...</p>
  </div>`;

  const minimumLoadingTime = new Promise((resolve) => {
    setTimeout(resolve, 600);
  });

  const apiURL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`;

  fetch(apiURL) 
    .then((response) => response.json())
    .then((data => {
      return minimumLoadingTime.then(() => data);
    }))
    .then((data) => {
      if (data.Response === "True") {
        movieResults = data.Search;
        movieContainer.innerHTML = displayMovies(movieResults);
        
      } else {
        movieContainer.innerHTML = `<p>No movies found. Please refine your search and try again..</p>`;
      }
    })
    .catch((error) => {
      console.error("Something went wrong:", error);
      movieContainer.innerHTML = `
    <p>Error</p>
    `;
    });
}

function showResults(searchTerm) {
    if (searchTerm.trim()) {
      resultsInfo.innerHTML = `<h2>Showing: ${searchTerm}</h2>`
      return;
    } else {
      resultsInfo.innerHTML = "";
    }
}
    

function displayMovies(movies) {
    const innerHTML = movies
      .map((movie) => {
        const poster = movie.Poster !== "N/A" ? movie.Poster : "fallBackPoster";
        
        return `
        <div class="movie__card">
        <img src="${poster}"
        onerror="this.onerror=null; this.src='${fallbackPoster}'"
        alt="Movie Poster" class="movie__card--img">
        <div class="movie__card--text">
          <h4 class="movie__card--title">${movie.Title}</h4>
          <h4 class="movie__year">${movie.Year}</h4>
        </div>
      </div>
      `;
      })
      .join("");
    return innerHTML;
}


function sortMovies(sortOption) {
    const sortedMovies = [...movieResults];
    if (sortOption === "az") {
      sortedMovies.sort((a, b) => {
        return a.Title.localeCompare(b.Title);
      });
    }
    else if (sortOption === "oldest") {
      sortedMovies.sort((a, b) => {
        return getMovieYear(a.Year) - getMovieYear(b.Year);
      });
    }
    else if (sortOption === "newest") {
      sortedMovies.sort((a, b) => {
        return getMovieYear(b.Year) - getMovieYear(a.Year);
      });
    }

    movieContainer.innerHTML = displayMovies(sortedMovies);
}

function getMovieYear(year) {
  return parseInt(year);
}


