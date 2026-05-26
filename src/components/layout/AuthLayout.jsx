import React from "react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <main className="flex-grow">
          <Outlet />
        </main>
        <footer className="flex justify-center pb-5  ">
          <ul className=" text-lg font-light text-stone-700 flex space-x-20 ">
            <li className="hover:border-b border-stone-600">Contact US</li>
            <li className="hover:border-b border-stone-600">Partnership</li>
            <li className="hover:border-b border-stone-600">Legal</li>
          </ul>
        </footer>
      </div>
    </>
  );
}

export default AuthLayout;
