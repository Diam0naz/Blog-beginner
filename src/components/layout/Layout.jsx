import React from "react";
import Nav from "./Nav";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <div className="flex flex-col justify-center min-h-screen">
        <header>
          <Nav />
        </header>

        <main className="flex-grow">
          <Outlet />
        </main>

        <footer>
          <Footer />
        </footer>
      </div>
    </>
  );
}

export default Layout;
