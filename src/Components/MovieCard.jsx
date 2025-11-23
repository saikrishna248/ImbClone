import React from "react";


// function Movies({ Poster, title }) {
function Movies({ Poster, title, handleWatchlist, movieobj, handleremoveFromWatchlist, MovieWatchlist }) {

  function doesExistInWatchlist(movieobj) {
    for (let i = 0; i < MovieWatchlist.length; i++) {
      if (MovieWatchlist[i].id == movieobj.id) {
        return true;
      }
    }
    return false;
  }

  return (
    <>
      <div
        className="h-[300px] w-[200px] rounded-lg bg-cover bg-center hover:scale-110 hover:duration-300 hover:cursor-pointer m-4"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${Poster})`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/*  Conditional rendering based on whether the movie is in the watchlist 
         Query string to check if movieobj exists in Watchlist */}
        {doesExistInWatchlist(movieobj) ?
          <div onClick={() => handleremoveFromWatchlist(movieobj)} className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60 ml-auto">
            &#10060;
          </div>
          : <div onClick={() => handleWatchlist(movieobj)} className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60 ml-auto">
            &#128525;
          </div>
        }

        {/* <div onClick={()=> handleWatchlist(movieobj)} className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60 ml-auto">
          &#128525;
        </div> */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.6)",
            padding: "8px",
            borderBottomLeftRadius: "8px",
            borderBottomRightRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3
            style={{
              color: "white",
              margin: 0,
              fontSize: "14px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </h3>
        </div>
      </div>
    </>
  );
}

export default Movies;
