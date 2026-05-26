import React, { useState } from "react";
import { Link } from "react-router-dom";
import usePosts from "../hooks/fetchingData";

const categoryColors = {
  Technology: "bg-blue-500",
  Health: "bg-pink-500",
  Education: "bg-amber-500",
  Religion: "bg-zinc-500",
  History: "bg-emerald-500",
  Philosophy: "bg-teal-300",
  Politics: "bg-green-300",
  Art: "bg-slate-500",
  Business: "bg-gray-500",
  Fashion: "bg-fuchsia-500",
  Lifestyle: "bg-teal-500",
  Travel: "bg-yellow-500",
  Food: "bg-orange-500",
  Entertainment: "bg-purple-500",
  Sports: "bg-green-500",
  Science: "bg-indigo-500",
  default: "bg-red-500",
};

function AccordionPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { data, isLoading } = usePosts();

  const flashNews = data?.slice(3, 8);

  if (isLoading)
    return (
      <div className="w-11/12 mx-auto my-5 h-[500px] bg-stone-100 rounded-3xl animate-pulse" />
    );

  return (
    <div className="w-11/12 mx-auto my-5">
      <div className="w-full h-[450px] lg:h-[500px] gap-2 flex flex-col lg:flex-row lg:gap-3">
        {flashNews?.map((item, i) => (
          <div
            key={item.id}
            onMouseEnter={() => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(0)}
            className={`border transition-all ease-out duration-500 relative grid place-items-center overflow-hidden border-black rounded-3xl
              ${activeIndex === i ? "lg:w-2/5 w-full h-3/5 lg:h-full" : "lg:w-1/5 w-full h-1/5 lg:h-full"}`}>
            <img
              src={item.featured_image_url_full}
              alt={item.title}
              className={`${activeIndex === i ? "brightness-75" : "brightness-50"} w-full h-full object-cover`}
            />

            {/* Mobile read button */}
            <Link
              to={`/home/post/${item.id}`}
              className="absolute hover:bg-stone-600 hover:text-stone-200 transition-all ease-in duration-300 right-5 top-5 text-sm lg:hidden text-stone-100 font-normal p-2 bg-stone-300 rounded-full">
              Read now!
            </Link>

            <span
              className={`absolute hover:brightness-90 transition-all ease-in duration-500 left-5 top-5 text-sm font-normal p-2 text-white
                ${activeIndex === i ? "rounded-xl w-40" : "rounded-t-xl w-28 rounded-bl-xl"}
                ${categoryColors[item?.category?.name] || categoryColors.default}`}>
              {item?.category?.name}
            </span>

            <div
              className={`absolute top-1/4 lg:top-1/2 left-5 flex flex-col justify-center lg:gap-4 pr-5 transform transition-all duration-700 ease-in-out
                ${activeIndex === i ? "opacity-100 translate-y-0" : "opacity-50 translate-y-4"}`}>
              <div className="mt-5">
                <h1 className="text-white font-light text-lg lg:text-2xl capitalize">
                  {item.title}
                </h1>
                <p className="text-white font-thin text-sm lg:text-base leading-snug lg:line-clamp-1 line-clamp-2">
                  {item.content?.replace(/<[^>]*>/g, "")}
                </p>
              </div>

              <div className="lg:block hidden">
                <Link
                  to={`/home/post/${item.id}`}
                  className={`${
                    activeIndex === i ? "block opacity-100 translate-y-0" : "hidden opacity-0 translate-y-4"
                  } inline-block text-lg w-32 text-center font-normal p-2 hover:bg-stone-600 hover:text-stone-200 transition-all ease-in duration-300 bg-stone-400 text-stone-100 rounded-full`}>
                  Read now!
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AccordionPage;
