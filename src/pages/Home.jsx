import React, { useState } from "react";
import usePosts from "../hooks/fetchingData";
import { useAuth } from "@/context/authContext";
import useCategories from "@/hooks/fetchingCategories";
import { IoArrowBack } from "react-icons/io5";
import { GrLinkNext } from "react-icons/gr";
import { Link } from "react-router-dom";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Carousel from "@/components/Carousel";
import AccordionPage from "@/components/Accordion";

function Home() {
  const { user, isLoading: loading, signIn, signOut } = useAuth();
  const { data, isLoading, isError, error, refetch } = usePosts();
  const [pageNumber, setPageNumber] = useState(1);
  const {
    data: categories,
    isLoading: fetching,
    isError: failed,
    error: message,
  } = useCategories(pageNumber);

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
    Fashion: " bg-fuchsia-500/50",
    Lifestyle: "bg-teal-500/50",
    Travel: "bg-yellow-500/50",
    Food: "bg-orange-500/50",
    Entertainment: "bg-purple-500/50",
    Sports: "bg-green-500/50",
    Science: "bg-indigo-500/50",
    default: "bg-red-500/50", // Fallback color
  };

  const categoryTextColors = {
    Technology: "text-blue-700/50",
    Health: "text-pink-700/50",
    Education: "text-amber-700/50",
    Religion: "text-zinc-700/50",
    History: "text-emerald-700/50",
    Philosophy: "text-teal-700/50",
    Politics: "text-green-700/50",
    Art: "text-slate-700/50",
    Business: "text-gray-700/50",
    Fashion: " text-fuchsia-700/50",
    Lifestyle: "text-teal-700/50",
    Travel: "text-yellow-700/50",
    Food: "text-orange-700/50",
    Entertainment: "text-purple-700/50",
    Sports: "text-green-700/50",
    Science: "text-indigo-700/50",
    default: "text-red-700/50", // Fallback color
  };

  const image =
    data
      ?.slice(53, 59)
      ?.map((post) => post.featured_image_url_full)
      .filter((url) => typeof url === "string" && url.trim() !== "") ?? [];

  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  const cards = data?.map((post) => (
    <div key={post?.id}>
      <article className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 flex flex-col h-[500px]">
        <img
          src={post.featured_image_url_full}
          alt={post.title}
          className="w-full h-56 object-cover"
        />

        <div className="flex flex-col flex-1 p-5">
          <span
            className={`text-sm font-medium uppercase dark:text-blue-400 tracking-wide p-1  rounded-t-md rounded-bl-md
            ${
              categoryTextColors[post?.category?.name] ||
              categoryTextColors.default
            } 
            ${categoryColors[post?.category?.name] || categoryColors.default}`}>
            {post.category.name}
          </span>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-2 line-clamp-2">
            <Link to={`/home/post/${post.id}`}>{post.title}</Link>
          </h2>

          <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
            {post.content}
          </p>

          <div className="flex items-center mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-stone-500 rounded-full flex items-center justify-center text-white text-xs">
                {capitalize(post.user.name.charAt(0))}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {post.user.name}
                </p>

                <p className="text-xs text-gray-500">{post.user.team_name}</p>
              </div>
            </div>
            <span className="ml-auto text-xs text-gray-400">
              {new Date(post.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </article>
    </div>
  ));

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin size-12 rounded-full border-4 border-stone-200 border-t-stone-500 mx-auto mb-4"></div>
          <p className="text-stone-500 font-light text-lg">Loading posts...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-stone-500 text-xl font-light">Posts could not be retrieved at the moment</p>
        <button
          onClick={refetch}
          className="px-6 py-2 rounded-lg bg-stone-600 text-white hover:bg-stone-700 transition-colors">
          Retry
        </button>
      </div>
    );

  return (
    <>
      {/* <h1>You Are Logged in {user.name}</h1> */}

      <div className="flex relative w-11/12 mx-auto justify-center items-center h-20 my-5">
        <div className="flex overflow-auto h-full w-full items-center scroll-smooth justify-center">
          {categories?.data?.map((category) => (
            <div key={category.id}>
              <div
                className={` m-1.5 p-2 rounded-lg text-xl font-light ${
                  categoryTextColors[category?.name] ||
                  categoryTextColors.default
                } ${categoryColors[category?.name] || categoryColors.default}`}>
                <Link to={`/home/category/${category.name}`}>
                  {category.name}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <button
          className="absolute -left-5 top-1/2 transform transition-all duration-300 ease-in -translate-y-1/2 active:bg-stone-500 bg-white/70 hover:bg-stone-400 text-black px-3 py-2 rounded-full shadow-md flex items-center gap-0.5"
          onClick={() => setPageNumber((page) => page - 1)}
          disabled={pageNumber === 1}>
          <IoArrowBack />
        </button>

        <button
          onClick={() => setPageNumber((page) => page + 1)}
          className="absolute -right-4 top-1/2 transform transition-all duration-300 ease-in -translate-y-1/2 active:bg-stone-500 bg-white/70 hover:bg-stone-400 text-black px-3 py-2 rounded-full shadow-md flex items-center gap-0.5"
          disabled={pageNumber === 2}>
          <GrLinkNext />
        </button>
      </div>

      <section>
        {isLoading ? (
          <SkeletonTheme
            baseColor="#d0cbc3"
            highlightColor="#eae7e3"
            direction="ltr"
            borderRadius="1rem"
            duration={1.5}
            customHighlightBackground="linear-gradient(
                                          90deg,
                                          var(--base-color) 40%,
                                          var(--highlight-color) 50%,
                                          var(--base-color) 60%
                                        )">
            <div className="w-11/12 h-[500px] mx-auto my-5 rounded-2xl">
              <Skeleton width="100%" height="100%" />
            </div>
          </SkeletonTheme>
        ) : (
          <AccordionPage />
        )}
      </section>

      {/* <section className="grid grid-cols-3 gap-2.5 w-11/12 mx-auto">
        {cards?.slice(4, 10)}
      </section> */}

      <section>
        {isLoading ? (
          <SkeletonTheme
            baseColor="#d0cbc3"
            highlightColor="#eae7e3"
            direction="ltr"
            borderRadius="1rem"
            duration={1.5}
            customHighlightBackground="linear-gradient(
                                          90deg,
                                          var(--base-color) 40%,
                                          var(--highlight-color) 50%,
                                          var(--base-color) 60%
                                        )">
            <div className="w-11/12 h-[500px] mx-auto my-5 rounded-2xl">
              <Skeleton width="100%" height="100%" />
            </div>
          </SkeletonTheme>
        ) : (
          <Carousel images={image} interval={5000} />
        )}
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-11/12 mx-auto my-8">
        {cards}
      </section>
    </>
  );
}

export default Home;
