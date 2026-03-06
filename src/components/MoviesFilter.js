import React, { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./MoviesFilter.css";

const movies = [
  // ... your movie objects here
   {
    id: 1,
    title: "Peaky Blinders",
    genre: "Drama",
    year: 2013,
    image:
      "https://www.themoviesflix.ac/wp-content/uploads/2022/06/p10182728_b_v13_bd-200x300.jpg",
    director: "Anthony Byrne",
    cast: [
      "cillian Murphy",
      "Paul Anderson",
      "Sophie Rundle",
      "Helen McCrory",
      "Natasha O'Keeffe",
    ],
    rating: "8.7 / 10",
  },
  {
    id: 2,
    title: "Scared to Death",
    genre: "Horror",
    year: 2024,
    image:
      "https://m.media-amazon.com/images/M/MV5BMmE3MWRkN2QtYWMyMi00NTM1LTkxMDgtZmFiNGQ4MzViZWIyXkEyXkFqcGc@._V1_QL75_UX126_.jpg",
    director: "Paul Boyd",
    cast: [
      "Lin Shaye",
      "Bill Moseley",
      "Olivier Paris",
      "Victoria Konefal",
      "Jade Choynoweth",
    ],
    rating: " 5.8 / 10",
  },
  {
    id: 3,
    title: "The Gates",
    genre: "Thriller",
    year: 2026,
    image:
      "https://m.media-amazon.com/images/M/MV5BNzBiYjg4ZTEtMGFiMy00NTg3LWFhODMtZWMzOWYzZTcyZjY5XkEyXkFqcGc@._V1_QL75_UX139.5_.jpg",
    director: "John Burr",
    cast: ["Mason Gooding", "Algee Smith", "Keith Powers", "NAtacha Ellie"],
    rating: "6.0 / 10",
  },
  {
    id: 4,
    title: "Saipan",
    genre: "Biography",
    year: 2025,
    image:
      "https://m.media-amazon.com/images/M/MV5BMWJmNWM2ZDItNzc3MS00NTMyLTg2MjMtYTcyM2Q1YmM2MGExXkEyXkFqcGc@._V1_QL75_UX280.5_.jpg",
    director: "Lisa Barros D'Sa",
    cast: ["Eanna HardWick", "Steve Coogan", "Peter McDonald"],
    rating: " 6.9 / 10",
  },
  {
    id: 5,
    title: "Toxic",
    genre: "Action",
    year: 2026,
    image:
      "https://m.media-amazon.com/images/M/MV5BOTU0NWI3MzktZGI0Zi00MzJlLWJkNTItMzZjMDZjOWFhNmFmXkEyXkFqcGc@._V1_QL75_UX217.5_.jpg",
    director: "Geethu Mohandas",
    cast: ["YAsh", "Nayanthara", "Kiara Advani"],
    rating: "0 / 10",
  },
  {
    id: 6,
    title: "The Pout-Pout Fish",
    genre: "Adventure",
    year: 2026,
    image:
      "https://m.media-amazon.com/images/M/MV5BNTBjNDdiZGMtZDMyZC00Y2QzLWJlMDYtZTUxMDQzMGY5NWM5XkEyXkFqcGc@._V1_QL75_UX220.5_.jpg",
    director: "Ricard Cusso",
    cast: ["Nick Offferman", "Miranda Otto", "Amy Sedaris"],
    rating: "6.4 / 10",
  },
  {
    id: 7,
    title: "Chickenhare and the Secret of the Groundhog",
    genre: "Adventure",
    year: 2025,
    image:
      "https://m.media-amazon.com/images/M/MV5BMDM4YTIzZDctZDMxMC00YmQ1LWFjMzItZjYxZTc5NWRmNjg0XkEyXkFqcGc@._V1_QL75_UX130.5_.jpg",
    director: "Benjamin Mousquet",
    cast: ["Joe Ochman", "John Steins", "Bernardo De Paula"],
    rating: "6.8 / 10",
  },
  {
    id: 8,
    title: "Dhurandhar: The Revenge",
    genre: "Action",
    year: 2026,
    image:
      "https://m.media-amazon.com/images/M/MV5BYTNmMTRlYzQtMTA5MS00MzU3LThjMGItNGM4MTMzNGM4YzI5XkEyXkFqcGc@._V1_QL75_UX262.5_.jpg",
    director: "Aditya Dhar",
    cast: ["Ranveer Sing", "Sara Arjun", "Rakesh Bedi"],
    rating: "7.6 / 10",
  },
  {
    id: 9,
    title: "Marty Supreme",
    genre: "Drama",
    year: 2025,
    image:
      "https://m.media-amazon.com/images/M/MV5BYmUyZjU5ZTUtNjYyYS00YTVhLWE5YjAtOWE1Njk1ZjNlYmM4XkEyXkFqcGc@._V1_QL75_UX208.5_.jpg",
    director: "Josh Safdie",
    cast: ["Timothée ChalametGwynet", "h Paltrow", "Odessa A'zion"],
    rating: "7.9 / 10",
  },
  {
    id: 10,
    title: "Sinners",
    genre: "Horror",
    year: 2025,
    image:
      "https://th.bing.com/th/id/OIP.WtaNoWyYkajEtAUBvRIK-QHaK-?w=205&h=304&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    director: "Ryan Coogler",
    cast: ["Michael B. Jordan", "Jack O'Connell", "Hailee Steinfeld"],
    rating: "7.5 / 10",
  },
];

function MoviesFilter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");

  // Collect unique genres
  const genres = ["All", ...new Set(movies.map((movie) => movie.genre))];

  // Add to favorites
  const addToFavorites = (movie) => {
    if (!favorites.find((fav) => fav.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  // Remove from favorites
  const removeFromFavorites = (movieId) => {
    setFavorites(favorites.filter((fav) => fav.id !== movieId));
  };

  // Filter movies by search term and genre
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="movie-list">
      <div className="mainContent">
        {/* Search Section */}
        <div className="searchSection">
          <input
            type="text"
            placeholder="Search Your Movies......"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Genres Section */}
        <div className="genresSection">
          {genres.map((genre) => (
            <button
              key={genre}
              className={`genre-btn ${
                selectedGenre === genre ? "active" : ""
              }`}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Movies Section */}
        <h2>All Movies</h2>
        <div className="movies-grid">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <div className="img-wrapper">
                <img src={movie.image} alt={movie.title} />
                <button
                  className="thebtn"
                  onClick={() => addToFavorites(movie)}
                >
                  <i className="fa-solid fa-heart"></i>
                </button>
              </div>
              <h3>{movie.title}</h3>
              <p>
                {movie.genre} | {movie.year}
              </p>
            </div>
          ))}
        </div>

        {/* Favorites Section */}
        <h2>Favorites</h2>
        <div className="favorites-grid">
          {favorites.length === 0 ? (
            <p>No favorites yet!</p>
          ) : (
            favorites.map((fav) => (
              <div key={fav.id} className="movie-card">
                <div className="img-wrapper">
                  <img src={fav.image} alt={fav.title} />
                  <button
                    className="thebtn"
                    onClick={() => removeFromFavorites(fav.id)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
                <h3>{fav.title}</h3>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MoviesFilter;
