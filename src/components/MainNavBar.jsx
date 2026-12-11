import React, { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaStar,
  FaShoppingBag,
  FaUser,
  FaPhoneAlt,
} from "react-icons/fa";

const links = [
  { label: "Home", href: "#home", icon: FaHome },
  { label: "Features", href: "#features", icon: FaStar },
  { label: "Products", href: "#products", icon: FaShoppingBag },
  { label: "About Me", href: "#about", icon: FaUser },
  { label: "Contact", href: "#contact", icon: FaPhoneAlt },
];

const MainNavBar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const handleClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <nav className="border-b border-yellow-500/30 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* mobile: menu button */}
        <div className="flex items-center justify-between py-1.5 md:hidden">
          <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
            Menu
          </span>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500 text-base text-gray-900 transition-all duration-300 hover:bg-yellow-400 active:scale-95"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* links */}
        <ul
          className={`${
            open ? "flex" : "hidden"
          } mb-2 flex-col gap-0.5 rounded-xl bg-gray-800/60 p-1.5 md:mb-0 md:flex md:flex-row md:items-center md:justify-center md:gap-2 md:bg-transparent md:p-0`}
        >
          {links.map(({ label, href, icon: Icon }) => {
            const isActive = active === href;
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => handleClick(href)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-all duration-300 md:py-2 ${
                    isActive
                      ? "bg-yellow-500 !text-gray-900 md:bg-white/10 md:!text-white"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Icon
                    className={`text-sm ${
                      isActive ? "md:text-yellow-500" : "text-yellow-500"
                    }`}
                  />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default MainNavBar;
