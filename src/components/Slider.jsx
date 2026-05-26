import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { GrLinkNext } from "react-icons/gr";

function Slider({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    return setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <>
      {" "}
      <div className="relative w-11/12  mx-auto my-5 rounded-2xl">
        {images && images.length > 0 && (
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex}`}
            className="w-full h-[500px] object-cover rounded-3xl transition duration-700 ease-in-out border border-stone-700"
          />
        )}

        {/* Prev and Next Buttons */}
        <button
          onClick={prevSlide}
          className="absolute -left-4 top-1/2 transform transition-all duration-300 ease-in -translate-y-1/2 active:bg-stone-500 bg-white/70 hover:bg-white text-black px-3 py-2 rounded-full shadow-md">
          <IoArrowBack />
        </button>

        <button
          onClick={nextSlide}
          className="absolute -right-4 top-1/2 transform transition-all duration-300 ease-in -translate-y-1/2 active:bg-stone-500 bg-white/70 hover:bg-white text-black px-3 py-2 rounded-full shadow-md">
          <GrLinkNext />
        </button>

        {/* Clickable Buttons */}
        <div className="absolute top-10 left-32 transform -translate-x-1/2 flex gap-2 ">
          {images.map((_, index) => (
            <button
              key={index}
              className={` h-3 rounded-full ${
                index === currentIndex
                  ? "bg-stone-500 w-12  transition-all duration-300 ease-in"
                  : "bg-stone-300 w-5  transition-all duration-300 ease-in"
              }`}
              onClick={() => setCurrentIndex(index)}></button>
          ))}
        </div>
      </div>
    </>
  );
}

export default Slider;
