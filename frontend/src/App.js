import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PlayerProvider } from "./context/PlayerContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ThemeProvider } from "./context/ThemeContext";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Library from "./components/Library";
import Playlist from "./components/Playlist";
import About from "./components/About";
import Player from "./components/Player";
import Footer from "./components/Footer";

function AppContent() {
  useKeyboardShortcuts();
  
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/playlist" element={<Playlist />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Player />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <PlayerProvider>
        <BrowserRouter>
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/library" element={<Library />} />
              <Route path="/playlist" element={<Playlist />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <Player />
          <Footer />
        </BrowserRouter>
      </PlayerProvider>
    </div>
  );
}

export default App;
