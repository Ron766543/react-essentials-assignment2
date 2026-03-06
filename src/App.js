import React, { useState } from "react";
import MoviesFilter from "./components/MoviesFilter";
import "./App.css";
import ThemeToggle from "./components/ThemeToggle";

function App() {

  return (
    <div className="App">
      <header className="App-header">
        <h1>Moviez Folder</h1>
        <p>
          <ThemeToggle className="theme-toggle" />
        </p>
      </header>
      <MoviesFilter />


    </div>
  );
}

export default App;
