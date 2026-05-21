import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import MovieDescription from "./MovieDescription";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDescription />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
