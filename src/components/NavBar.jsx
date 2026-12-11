import React from "react";
import { FaMobile } from "react-icons/fa";
import { IoChatbubblesOutline } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";
import { TfiHeadphoneAlt } from "react-icons/tfi";

const NavBar = () => {
  return (
    <nav className="border-b-2 border-yellow-500 bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
        {/* logo */}
        <div className="flex items-center gap-2 text-lg font-bold text-gray-800 sm:text-xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-500 text-gray-900">
            <FaMobile />
          </span>
          <span>Mobile Brand</span>
        </div>

        {/* search: own row on phones, centered on md+ */}
        <div className="order-last w-full md:order-none md:w-auto md:max-w-md md:flex-1">
          <input
            placeholder="Search Here"
            className="w-full rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
          />
        </div>

        {/* actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            aria-label="Help"
            className="flex items-center gap-2 rounded-lg bg-yellow-500 px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white md:px-4"
          >
            <TfiHeadphoneAlt className="text-base" />
            <span className="hidden lg:inline">How can we help you</span>
          </button>

          <button
            aria-label="Chat"
            className="text-2xl text-gray-700 transition hover:text-yellow-600"
          >
            <IoChatbubblesOutline />
          </button>

          <button
            aria-label="Cart"
            className="text-2xl text-gray-700 transition hover:text-yellow-600"
          >
            <MdOutlineShoppingCart />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
