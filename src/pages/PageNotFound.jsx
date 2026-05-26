import React from "react";
import { useNavigate } from "react-router-dom";

function PageNotFound() {
  const navigate = useNavigate();
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-50">
      <p className="text-9xl font-bold text-stone-200 select-none">404</p>
      <h1 className="text-4xl font-extralight text-stone-600 -mt-8">
        Page Not Found
      </h1>
      <p className="text-stone-400 font-light text-lg">
        The page you're looking for doesn't exist.
      </p>
      <button
        onClick={() => navigate(-1)}
        className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-stone-600 to-stone-400 text-white font-light hover:brightness-110 active:brightness-95 transition-all duration-200">
        ← Go Back
      </button>
    </main>
  );
}

export default PageNotFound;
