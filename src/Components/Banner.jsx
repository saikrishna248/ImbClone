import React from "react";

function Banner() {
  return (
    // <div className='h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end'
        <div className='h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end'

      style={{
        backgroundImage:
          "url(https://static0.srcdn.com/wordpress/wp-content/uploads/2018/09/Avengers-Infinity-War-poster.jpg)",
      }}
    >
      <div className="text-white text-xl text-center w-full bg-blue-900/60">
        Avengers Endgame
      </div>
    </div>
  );
}

export default Banner;
