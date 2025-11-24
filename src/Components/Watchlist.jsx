import React from "react";
import { useState, useEffect } from "react";
import genre from "../Utilities/Grnere";

function Watchlist({ MovieWatchlist, setMovieWatchlist ,handleremoveFromWatchlist}) {
  let [searchTerm, setSearchTerm] = useState("");
  let [genereList, setGenereList] = useState(["All Genres"]);
  let [currentGenere, setCurrentGenere] = useState(["All Genres"]);

  let handleFilter = (genere) => {
    setCurrentGenere(genere);
  };

  let sortIncreasing = () => {
    let sortedList = [...MovieWatchlist].sort(
      (a, b) => a.vote_average - b.vote_average
    );
    // console.log(sortedList);
    setMovieWatchlist(sortedList);
  };

  let sortDecreasing = () => {
    let sortedList = [...MovieWatchlist].sort(
      (a, b) => b.vote_average - a.vote_average
    );
    //console.log(sortedList);
    setMovieWatchlist(sortedList);
  };

  let sortIncreasingPopularity = () => {
    let sortedList = [...MovieWatchlist].sort(
      (a, b) => b.popularity - a.popularity
    );
    setMovieWatchlist(sortedList);
  };
  let sortDecreasingPopularity = () => {
    let sortedList = [...MovieWatchlist].sort(
      (a, b) => a.popularity - b.popularity
    );
    setMovieWatchlist(sortedList);
  };

  useEffect(() => {
    let temp = MovieWatchlist.map((MovieObj) => {
      return genre[MovieObj.genre_ids[0]];
    });
    temp = ["All Genres", ...new Set(temp)];
    setGenereList(temp);
  }, [MovieWatchlist]);

  // console.log(genereList);
  //ikkada new set use chesi duplicate genres ni remove chesi unique genres matrame temp array lo pettanu
  // taruvatha aa temp array ni genereList state lo set chestanu
  // appudu genereList lo unique genres untayi

  return (
    <>
      <div>
        <div className="flex justify-center flex-wrap m-4">
          {genereList.map((genere) => {
            return (
              <div
                onClick={() => handleFilter(genere)}
                key={genere}
                className={
                  currentGenere == genere
                    ? "flex justify-center items-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold mx-2"
                    : "flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold mx-2"
                }
              >
                {genere}
              </div>
            );
          })}

          {/* <div className='flex justify-center items-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold mx-4'>Action</div>
          <div className='flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold'>Action</div> */}
        </div>
        <div className="flex justify-center my-4">
          <input
            type="text"
            placeholder="Search for movies"
            className=" p-2 border border-gray-300 rounded-md outline-none bg-gray-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200 m-8 ">
          <table className="w-full text-gray-500 text-center">
            <thead className="border b-2">
              <tr>
                {/* <th >Name</th>
                <th className="flex justify-center items-center">
                  <div className="p-2" onClick={sortIncreasing}> <i className="fa-solid fa-arrow-up"></i></div>
                  <div className="p-2">Ratings</div>
                  <div className="p-2" onClick={sortDecreasing}> <i className="fa-solid fa-arrow-down"></i></div>
                </th>
                <th className="flex justify-center items-center">
                  <div className="p-2" onClick={sortIncreasingPopularity}> <i className="fa-solid fa-arrow-up"></i></div>
                  <div className="p-2">Popularity</div>
                  <div className="p-2" onClick={sortDecreasingPopularity}> <i className="fa-solid fa-arrow-down"></i></div>
                </th>
                <th >Genre</th> */}

                {/* Name */}
                <th className="px-4">Name</th>

                {/* Ratings */}
                <th className="px-4">
                  <div className="flex items-center justify-center gap-2">
                    <i
                      className="fa-solid fa-arrow-up cursor-pointer"
                      onClick={sortIncreasing}
                    ></i>
                    <span>Ratings</span>
                    <i
                      className="fa-solid fa-arrow-down cursor-pointer"
                      onClick={sortDecreasing}
                    ></i>
                  </div>
                </th>

                {/* Popularity */}
                <th className="px-4">
                  <div className="flex items-center justify-center gap-2">
                    <i
                      className="fa-solid fa-arrow-up cursor-pointer"
                      onClick={sortIncreasingPopularity}
                    ></i>
                    <span>Popularity</span>
                    <i
                      className="fa-solid fa-arrow-down cursor-pointer"
                      onClick={sortDecreasingPopularity}
                    ></i>
                  </div>
                </th>

                {/* Genre */}
                <th className="px-4">Genre</th>
              </tr>
            </thead>
            <tbody>
              {/* {MovieWatchlist.map((MovieObj) => {
                return (
                  <tr key={MovieObj.id} className="border-b-2">
                    <td className="flex items-center px-6 py-4">
                      <img src={`https://image.tmdb.org/t/p/original${MovieObj.poster_path}`} alt="Movie Poster" className="h-[6rem] w-[10rem]"></img>
                      <div className="mx-10">{MovieObj.title}</div>
                    </td>
                    <td>{MovieObj.vote_average}</td>
                    <td>{MovieObj.popularity}</td>
                    <td>Suspense</td>
                    <td className="text-red-800"> Delete</td>
                  </tr>
                )
              })} */}

              {/*ikkada nenu search term prakaram filter chesi display cheyali ,
              filter method lo movie title lo search term unda leda ani check chesi display cheyali aa methid lo */}

              {/*   1) oka  filter emo paina Tabs ki 
                    2)  oka filter emo search ki
                   3) Last lo data ni  map Cheasthunnam */}
              {MovieWatchlist
                .filter((MovieObj) => {
                  if (currentGenere === "All Genres") {
                    return true;
                  } else {
                    return genre[MovieObj.genre_ids[0]] === currentGenere;
                  }
                })
                .filter((MovieObj) => {
                  return MovieObj.title
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());
                })
                .map((MovieObj) => {
                  return (
                    <tr key={MovieObj.id} className="border-b-2">
                      <td className="flex items-center px-6 py-4">
                        <img
                          src={`https://image.tmdb.org/t/p/original${MovieObj.poster_path}`}
                          alt="Movie Poster"
                          className="h-[6rem] w-[10rem]"
                        ></img>
                        <div className="mx-10">{MovieObj.title}</div>
                      </td>
                      <td>{MovieObj.vote_average}</td>
                      <td>{MovieObj.popularity}</td>
                      <td>{genre[MovieObj.genre_ids[0]]}</td>
                      <td className="text-red-800"> 
                        <div onClick={()=>handleremoveFromWatchlist(MovieObj)}>Delete</div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Watchlist;
