import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import Carousel from "../components/Carousel";
import usePosts from "../hooks/fetchingData";
import AccordionPage from "../components/Accordion";
import Slider from "../components/Slider";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Footer from "../components/layout/Footer";

function Landing() {
  const { user } = useAuth();
  const { data, isLoading } = usePosts();

  if (user) return <Navigate to="/home" replace />;

  const image =
    data
      ?.slice(33, 39)
      ?.map((post) => post.featured_image_url_full)
      .filter((url) => typeof url === "string" && url.trim() !== "") ?? [];

  const image3 =
    data
      ?.slice(30, 35)
      ?.map((post) => post.featured_image_url_full)
      .filter((url) => typeof url === "string" && url.trim() !== "") ?? [];
  return (
    <>
      <nav className="w-full mx-auto shadow-md shadow-slate-200  p-5 py-1.5 h-20 flex items-center justify-between ">
        <h1 className="text-5xl font-extralight bg-clip-text text-transparent bg-gradient-to-tr from-stone-500 to-stone-300  ">
          The Gist
        </h1>
        <aside className=" flex items-center justify-between gap-2.5">
          <Link to="signin">
            <button className="w-52 h-16 rounded-xl bg-gradient-to-bl from-stone-400 to-zinc-300 text-2xl font-light text-white hover:brightness-75 active:brightness-105 active:text-stone-500 transition-discrete duration-200 ease-linear">
              Sign-up
            </button>
          </Link>
          <Link to="login">
            <button className="w-52 h-16 rounded-xl bg-gradient-to-bl from-stone-400 to-zinc-300 text-2xl font-light text-white hover:brightness-75 active:brightness-105 active:text-stone-500 transition-discrete duration-200 ease-linear">
              Sign-in
            </button>
          </Link>
        </aside>
      </nav>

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
          <Slider images={image3} />
        )}
      </section>

      {/* <Button>Shadcn</Button> */}
      <Footer />
    </>
  );
}

export default Landing;

