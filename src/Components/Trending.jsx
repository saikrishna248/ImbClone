import React, { useEffect ,useState} from "react";
import Movie from "./MovieCard";
import axios from "axios";
import Paging from "./Paging.jsx";
function Trending({handleWatchlist ,handleremoveFromWatchlist ,MovieWatchlist}) {

const [movies, setMovies] = useState([]);
const [pageNo, setPageNo] = useState(1);

const prepageNo = () => {
  if(pageNo>1){
    setPageNo(pageNo-1);
  }};
  const nextpageNo = () => {
    setPageNo(pageNo+1);
  }

  useEffect(() => {
    // Fetch trending movies data from an API or database here
    // For now, we will just log a message to the console
    axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=76b73a5dc1167c211df4e8ac0ba68d75&language=en-US&page=${pageNo}`).then((response) => {
      // console.log(response.data.results);
      setMovies(response.data.results);
    });
     }, [pageNo]);
  return (
    <>
      <div className="font-bold text-center text-2xl">Trending movies</div>
      <div className="w-full flex flex-wrap justify-end gap-4">
        {movies.map((movie) => {
          return <Movie key={movie.id} movieobj={movie} Poster={movie.poster_path} title={movie.title} handleWatchlist={handleWatchlist} handleremoveFromWatchlist={handleremoveFromWatchlist} MovieWatchlist={MovieWatchlist} />;
        })}
      
      </div>
      <Paging prepageNo={prepageNo}  nextpageNo ={nextpageNo} pageNo={pageNo}/>
    </>
  );
}

export default Trending;
