import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import usePosts from "../hooks/fetchingData";

const categoryColors = {
  Technology: "bg-blue-500/50",
  Health: "bg-pink-500/50",
  Education: "bg-amber-500/50",
  Religion: "bg-zinc-500/50",
  History: "bg-emerald-500/50",
  Philosophy: "bg-teal-300/50",
  Politics: "bg-green-300/50",
  Art: "bg-slate-500/50",
  Business: "bg-gray-500/50",
  Fashion: "bg-fuchsia-500/50",
  Lifestyle: "bg-teal-500/50",
  Travel: "bg-yellow-500/50",
  Food: "bg-orange-500/50",
  Entertainment: "bg-purple-500/50",
  Sports: "bg-green-500/50",
  Science: "bg-indigo-500/50",
  default: "bg-red-500/50",
};

function Carousel({ images, interval }) {
  const { data } = usePosts();
  const flashNews = data?.slice(33, 39);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    if (!images?.length) return;
    const slider = setInterval(nextSlide, interval);
    return () => clearInterval(slider);
  }, [currentIndex, interval, images?.length]);

  if (!images?.length)
    return <p className="text-center text-stone-400 py-10">Images not available</p>;

  return (
    <div className="relative w-11/12 mx-auto my-5 rounded-2xl">
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex}`}
        className="w-full h-[500px] rounded-3xl transition duration-700 ease-in-out border border-stone-700 brightness-90 object-cover"
      />

      {/* Dot indicators */}
      <div className="absolute top-10 left-32 transform -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 rounded-full transition-all duration-500 ease-in ${
              index === currentIndex ? "bg-stone-500 w-12" : "bg-stone-300 w-5"
            }`}
          />
        ))}
      </div>

      {/* Category badge */}
      {flashNews?.map((post, i) => (
        <div key={post.title}>
          <span
            className={`absolute transition-all ease-in duration-500 right-5 top-5 text-sm font-normal p-2 text-white
              ${currentIndex === i ? "rounded-t-xl rounded-bl-xl w-40 z-10 opacity-100" : "rounded-t-xl w-28 rounded-bl-xl opacity-0"}
              ${categoryColors[post?.category?.name] || categoryColors.default}`}>
            {post?.category?.name}
          </span>
        </div>
      ))}

      {/* Post info overlay */}
      {flashNews?.map((post, i) =>
        currentIndex === i ? (
          <div key={post?.title} className="absolute bottom-24 left-5 right-5">
            <h1 className="text-4xl font-medium text-stone-100 line-clamp-2">{post.title}</h1>
            <div
              className="line-clamp-2 text-stone-200 text-sm mt-1"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            <Link
              to={`/home/post/${post.id}`}
              className="mt-3 inline-block text-lg font-normal px-5 py-2 hover:bg-stone-600 hover:text-stone-200 transition-all ease-in duration-300 bg-stone-400/80 text-stone-100 rounded-full">
              Read now!
            </Link>
          </div>
        ) : null
      )}
    </div>
  );
}

export default Carousel;
