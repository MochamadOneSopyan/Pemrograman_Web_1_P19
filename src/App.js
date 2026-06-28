import React, { useState } from "react";
import "./App.css";
import NavBar from "./components/NavigationBar";
import Intro from "./components/Intro";
import Trending from "./components/Trending";
import SuperHero from "./components/Superhero";
import "./style/landingPage.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  // Data film untuk Trending
  const trendingMovies = [
    {
      id: 1,
      title: "DUNE",
      image: require("./assets/images/trending/dune.jpg"),
      desc: "Sci-Fi action movie",
    },
    {
      id: 2,
      title: "EVERYTHING EVERWHERE",
      image: require("./assets/images/trending/everything.jpg"),
      desc: "Multiverse drama",
    },
    // ... tambahkan sisa data lainnya
  ];

  // Data film untuk Superhero
  const superheroMovies = [
    {
      id: 1,
      title: "ANT MAN",
      image: require("./assets/images/superhero/antman.jpg"),
      desc: "Action adventure",
    },
    {
      id: 2,
      title: "AVENGER",
      image: require("./assets/images/superhero/avenger.jpg"),
      desc: "Superheroes team up",
    },
    // ... tambahkan sisa data lainnya
  ];

  // Fungsi Filter
  const filteredTrending = trendingMovies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const filteredSuperhero = superheroMovies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <div className="myBG">
        {/* Mengirimkan fungsi setSearchTerm ke NavBar */}
        <NavBar onSearch={(term) => setSearchTerm(term)} />
        <Intro />
      </div>

      <div className="trending">
        {/* Mengirimkan data hasil filter ke komponen Trending */}
        <Trending movies={filteredTrending} />
      </div>

      <div className="superhero">
        {/* Mengirimkan data hasil filter ke komponen SuperHero */}
        <SuperHero movies={filteredSuperhero} />
      </div>
    </div>
  );
}

export default App;
