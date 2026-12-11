import React from "react";
import { FaGem, FaTruck, FaBoxOpen, FaPalette } from "react-icons/fa";

const features = [
  {
    icon: FaGem,
    title: "Premium Products",
    text: "Top-quality phones and accessories from trusted brands.",
  },
  {
    icon: FaTruck,
    title: "Fast Delivery",
    text: "Quick, tracked shipping to your doorstep.",
  },
  {
    icon: FaBoxOpen,
    title: "Free Shipping",
    text: "Enjoy free shipping on all orders above a set amount.",
  },
  {
    icon: FaPalette,
    title: "Custom Products",
    text: "Personalized cases and accessories made your way.",
  },
];

const Features = () => {
  return (
    <section className="bg-gradient-to-b from-amber-50 to-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl md:text-4xl">
            Features
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-yellow-500" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-xl border-t-4 border-t-yellow-500 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100 text-2xl text-yellow-600 transition group-hover:bg-yellow-500 group-hover:text-gray-900">
                <Icon />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                {title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
