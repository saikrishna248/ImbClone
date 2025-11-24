import { useState, useEffect } from "react";

import "./App.css";
import Navbar from "./Components/Navbar.jsx";
import Watchlist from "./Components/Watchlist.jsx";
import Movies from "./Components/MovieCard.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Banner from "./Components/Banner.jsx";
import Trending from "./Components/Trending.jsx";
function App() {

  let [MovieWatchlist, setMovieWatchlist] = useState([]);

  let handleWatchlist = (movieObject) => {
    let newWatchlist = [...MovieWatchlist, movieObject];
    localStorage.setItem("Localwatchlist", JSON.stringify(newWatchlist));
    setMovieWatchlist(newWatchlist);
    console.log(newWatchlist);
  }


  let handleremoveFromWatchlist = (movieObject) => {
    let newWatchlist = MovieWatchlist.filter(
      (movie) => movie.id !== movieObject.id
    );
    setMovieWatchlist(newWatchlist);
    localStorage.setItem("Localwatchlist", JSON.stringify(newWatchlist));
    console.log(newWatchlist);
  }

  // useEffect(() => {
  //   let storedWatchlist = localStorage.getItem(JSON.parse("Localwatchlist"))
  //   if (!storedWatchlist) {
  //     return
  //   } else {
  //     setMovieWatchlist(storedWatchlist)
  //   }
  // })

  useEffect(() => {
    let storedWatchlist = localStorage.getItem("Localwatchlist");
    if (!storedWatchlist) {
      return;
    }
    setMovieWatchlist(JSON.parse(storedWatchlist));
  }, []);


  return (
    <>
      {/* <div className="min-h-screen bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
        <h1 className="text-6xl font-bold text-white">Tailwind v3 Works!</h1>
      </div>    */}
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <Trending handleWatchlist={handleWatchlist} handleremoveFromWatchlist={handleremoveFromWatchlist} MovieWatchlist={MovieWatchlist} />

              </>
            }
          />
          <Route
            path="/Watchlist"
            element={
              <>
                <Watchlist MovieWatchlist={MovieWatchlist} setMovieWatchlist={setMovieWatchlist} handleremoveFromWatchlist={handleremoveFromWatchlist}/>
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
