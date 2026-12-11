import React from "react";
import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="h-1 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600" />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            Muhammad <span className="text-yellow-500">Talha</span>
          </h3>

          <div className="flex w-full flex-col items-center gap-3 text-sm md:w-auto md:flex-row md:gap-8">
            <a
              href="mailto:mohammadtalhaqureshiu0000@gmail.com"
              className="flex max-w-full items-center gap-2 break-all transition hover:text-yellow-500"
            >
              <FaEnvelope className="shrink-0 text-yellow-500" />
              mohammadtalhaqureshiu0000@gmail.com
            </a>

            <a
              href="tel:+923009206620"
              className="flex items-center gap-2 transition hover:text-yellow-500"
            >
              <FaPhoneAlt className="shrink-0 text-yellow-500" />
              0300 9206620
            </a>
          </div>

          <a
            href="https://wa.me/923009206620"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-800 text-xl text-white transition hover:bg-yellow-500 hover:text-gray-900"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>

      <div className="border-t border-gray-800 px-4 py-4 text-center text-xs">
        © 2026 Muhammad Talha. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
