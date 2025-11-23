import React from "react";

function Watchlist() {
  return (
    <>
      <div>
        <div className='flex justify-center flex-wrap m-4'>
          <div className='flex justify-center items-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold mx-4'>Action</div>
          <div className='flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold'>Action</div>
        </div>
        <div className="flex justify-center my-4">
          <input
            type="text"
            placeholder="Search for movies"
            className=" p-2 border border-gray-300 rounded-md outline-none bg-gray-200"
          />
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200 m-8 ">
          <table className="w-full text-gray-500 text-center">
            <thead className="border b-2">
              <tr >
                <th >Name</th>
                <th >Ratings</th>
                <th >Popularity</th>
                <th >Genre</th>


              </tr>
            </thead>
            <tbody>
              <tr className="border-b-2">
                <td className="flex items-center px-6 py-4">
                  <img src={`https://images-cdn.ubuy.co.in/633cae2eb5f1fa3ed74f58ac-titanic-movie-poster-leonardo-dicaprio.jpg`} alt="Movie Poster" className="h-[6rem] w-[10rem]"></img>
                  <div className="mx-10">The Titanic</div>
                </td>
                <td>8.6</td>
                <td>9</td>
                <td>Suspense</td>
                <td className="text-red-800"> Delete</td>
              </tr>
              <tr className="border-b-2">
                <td className="flex items-center px-6 py-4">
                  <img src={`https://images-cdn.ubuy.co.in/633cae2eb5f1fa3ed74f58ac-titanic-movie-poster-leonardo-dicaprio.jpg`} alt="Movie Poster" className="h-[6rem] w-[10rem]"></img>
                  <div className="mx-10">The Titanic</div>
                </td>
                <td>8.6</td>
                <td>9</td>
                <td>Suspense</td>
                <td className="text-red-800"> Delete</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Watchlist;
