import React from "react";

function Banner() {
  return (
    <section
      className="w-full   pl-2 md:pl-10  h-[600px] flex flex-col justify-center  text-left text-white"
      style={{
        backgroundImage: "url('https://i.ibb.co.com/LDH8j4Qg/Orange-Modern-Fruit-Store-Promotion-Banner-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Title */}
      <h1 className="text-4xl font-serif md:text-6xl font-bold mb-4 drop-shadow-lg">
        Nature’s Sweetness,
        <br></br>
         Just a <span className="text-green-700">Click Away</span> 
      </h1>

      {/* Subtitle / Note */}
      <p className="text-lg font-semibold font-serif text-white text-shadow-2xs md:text-shadow-none text-shadow-black  md:text-center md:text-2xl max-w-2xl drop-shadow-md">
        Handpicked fruits, bursting with flavor and goodness, delivered fresh from farm to table.
      </p>
    </section>
  );
}

export default Banner;
