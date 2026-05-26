import React, { useState } from "react";
import { FaTiktok } from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
import { AiOutlineInstagram } from "react-icons/ai";
import { FaArrowRightLong } from "react-icons/fa6";
import { BiChevronRight } from "react-icons/bi";

function Footer() {
  const [click, setClick] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();

    setClick(!click);
  };

  return (
    <>
      <div className=" w-full bg-gradient-to-br from-stone-400 to-zinc-500 px-5 py-3 flex justify-evenly ">
        <div className="flex flex-col">
          <h1 className="group relative font-light text-6xl text-transparent bg-clip-text bg-gradient-to-tr from-stone-400 to-stone-200  ">
            The Gist
            <span className="absolute left-0 -bottom-0.5 w-0 h-0 group-hover:w-full group-hover:h-0.5 bg-gradient-to-r from-stone-500 to-stone-300 transition-discrete duration-500 ease-out rounded "></span>
          </h1>
          <div className="flex gap-5 mt-9 mb-5 text-2xl text-stone-100 ">
            <FaTiktok className="hover:text-stone-400  text-stone-700 transition duration-500 ease-out" />
            <SiWhatsapp className="hover:text-stone-400 text-stone-700 transition duration-500 ease-out" />
            <AiOutlineInstagram className="hover:text-stone-400  text-stone-700 transition duration-500 ease-out " />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <h4 className="text-5xl text-stone-200 font-extralight ">Connect</h4>
          <ul>
            <li className="text-lg text-stone-200 hover:text-stone-600 font-extralight ">
              Twitter
            </li>
            <li className="text-lg text-stone-200 hover:text-stone-600 font-extralight ">
              LinkedIn
            </li>
            <li className="text-lg text-stone-200 hover:text-stone-600 font-extralight ">
              GitHub
            </li>
            <li className="text-lg text-stone-200 hover:text-stone-600 font-extralight ">
              Discord
            </li>
          </ul>
        </div>
        <div className="flex items-start flex-col">
          <h3 className="text-5xl text-stone-200 font-extralight ">
            Contact Us
          </h3>
          <div className="flex flex-col items-center">
            <div className="w-full h-16 rounded-xl relative mt-10">
              <input
                type="email"
                name=""
                id=""
                placeholder="Enter email adress "
                className="h-full w-full focus:outline-stone-200  focus:outline rounded-xl font-light text-stone-200 bg-zinc-200/30 p-6 hover:border-slate-200"
              />
              <button
                onMouseLeave={() => setClick(false)}
                onClick={handleClick}
                className="size-8 absolute top-[50%] -translate-y-[50%] right-2 flex justify-center items-center bg-stone-950 text-stone-400 rounded-lg hover:bg-stone-400 hover:text-stone-500 transition-all ease-out duration-400">
                {click ? <FaArrowRightLong /> : <BiChevronRight />}
                {/* */}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
