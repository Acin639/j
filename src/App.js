import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API_KEY = "f43ec82a5f24fe6190891894b7436c7a";
const BASE_IMG = "https://image.tmdb.org/t/p/original";

export default function App() {
  const [heroMovie, setHeroMovie] = useState(null);
  const [posters, setPosters] = useState([]);

  useEffect(() => {
    async function loadData() {
      const trending = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
      );
      const results = trending.data.results;
      setHeroMovie(results[Math.floor(Math.random() * results.length)]);
      setPosters(results);
    }
    loadData();
  }, []);

  return (
    <div className="hero"
      style={{
        backgroundImage: heroMovie ? `url(${BASE_IMG + heroMovie.backdrop_path})` : "none"
      }}
    >
      <header className="topbar">
        <div className="logo">LONESTREAM</div>
        <div className="controls">
          <button className="lang">English ▾</button>
          <button className="signin">Sign In</button>
        </div>
      </header>

      <div className="hero-content">
        <h1 className="headline">Unlimited movies, TV shows & more</h1>
        <p className="sub">Watch anywhere. Cancel anytime.</p>
        <p className="sub2">Ready to watch? Enter your email to create or restart your membership.</p>

        <div className="email-row">
          <input type="email" placeholder="Email Address" className="email-input" />
          <button className="cta">Get Started ▸</button>
        </div>
      </div>

      <div className="hero-overlay" />

      <div className="carousel-title">Trending Now</div>

      <div className="carousel">
        {posters.map((m) => (
          <img key={m.id}
            className="poster"
            src={BASE_IMG + m.poster_path}
            alt=""
          />
        ))}
      </div>
    </div>
  );
}
