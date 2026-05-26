import React from "react";
import { RiSearch2Line } from "react-icons/ri";
import { useAuth } from "@/context/authContext";
import { User2Icon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Nav() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  return (
    <div className="w-full mx-auto shadow-md shadow-slate-200 p-5 py-1.5 h-20 flex items-center justify-between">
      <Link to={user ? "/home" : "/"}>
        <h1 className="text-5xl font-extralight bg-clip-text text-transparent bg-gradient-to-tr from-stone-500 to-stone-300">
          The Gist
        </h1>
      </Link>

      <div>
        <ul className="flex space-x-5">
          {location.pathname !== "/home" && (
            <li className="text-lg text-stone-500 font-light transition-all duration-200 ease-linear group relative">
              <Link to="/home">
                Home
                <span className="w-0 h-0.5 group-hover:w-full absolute -bottom-1.5 left-0 bg-gradient-to-r from-stone-400 to-stone-200 transition-all duration-300 ease-linear" />
              </Link>
            </li>
          )}
          <li className="text-lg text-stone-500 font-light transition-all duration-200 ease-linear group relative">
            <Link to="/home">
              Articles
              <span className="w-0 h-0.5 group-hover:w-full absolute -bottom-1.5 left-0 bg-gradient-to-r from-stone-400 to-stone-200 transition-all duration-300 ease-linear" />
            </Link>
          </li>
          <li className="text-lg text-stone-500 font-light transition-all duration-200 ease-linear group relative">
            About
            <span className="w-0 h-0.5 group-hover:w-full absolute -bottom-1.5 left-0 bg-gradient-to-r from-stone-400 to-stone-200 transition-all duration-300 ease-linear" />
          </li>
        </ul>
      </div>

      <aside className="flex items-center justify-between gap-2.5">
        {user && (
          <Link to="/profile">
            <div className="mr-4 size-10 border border-stone-400 flex items-center justify-center rounded-full hover:border-none text-stone-500 hover:shadow-md shadow-stone-400">
              <User2Icon />
            </div>
          </Link>
        )}
        {user && (
          <button
            onClick={signOut}
            className="w-32 h-10 rounded-xl bg-gradient-to-bl from-stone-400 to-zinc-300 text-lg font-light text-white hover:brightness-75 active:brightness-105 active:text-stone-500 transition-discrete duration-200 ease-linear">
            Sign-out
          </button>
        )}
        {!user && (
          <>
            <Link to="/signin">
              <button className="w-32 h-10 rounded-xl bg-gradient-to-bl from-stone-400 to-zinc-300 text-lg font-light text-white hover:brightness-75 active:brightness-105 active:text-stone-500 transition-discrete duration-200 ease-linear">
                Sign-up
              </button>
            </Link>
            <Link to="/login">
              <button className="w-32 h-10 rounded-xl bg-gradient-to-bl from-stone-400 to-zinc-300 text-lg font-light text-white hover:brightness-75 active:brightness-105 active:text-stone-500 transition-discrete duration-200 ease-linear">
                Sign-in
              </button>
            </Link>
          </>
        )}
      </aside>
    </div>
  );
}

export default Nav;
