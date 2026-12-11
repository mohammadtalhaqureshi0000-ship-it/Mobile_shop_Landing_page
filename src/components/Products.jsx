import React, { useState, useMemo } from "react";
import { FaStar, FaRegStar, FaSearch } from "react-icons/fa";
import { products, categories } from "../api/products";

// one color per badge label
const tagStyles = {
  New: "bg-green-500 text-white",
  Sale: "bg-red-500 text-white",
  Hot: "bg-gray-900 text-yellow-400",
};
const DEFAULT_TAG_STYLE = "bg-yellow-500 text-gray-900";

const Stars = ({ rating }) => (
  <div className="flex items-center gap-0.5 text-sm text-yellow-500">
    {Array.from({ length: 5 }).map((_, i) =>
      i < rating ? (
        <FaStar key={i} />
      ) : (
        <FaRegStar key={i} className="text-gray-300" />
      ),
    )}
    <span className="ml-1 text-xs text-gray-500">({rating}.0)</span>
  </div>
);

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.detail.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="mb-8 text-center md:mb-10">
        <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl md:text-4xl">
          Our Products
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-yellow-500" />
      </div>

      {/* search + filters */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border border-gray-300 py-2 pl-10 pr-4 text-sm outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
          />
        </div>

        {/* scrolls sideways on phones, wraps on md+ */}
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                category === c
                  ? "border-yellow-500 bg-yellow-500 text-gray-900"
                  : "border-gray-300 bg-white text-gray-700 hover:border-yellow-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm text-gray-500">
        Showing {filtered.length} of {products.length} products
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 px-4 py-16 text-center">
          <p className="text-gray-600">No products match your search.</p>
          <button
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-yellow-500 px-5 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden bg-amber-50">
                {p.tag && (
                  <span
                    className={`absolute left-2 top-2 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs ${
                      tagStyles[p.tag] || DEFAULT_TAG_STYLE
                    }`}
                  >
                    {p.tag}
                  </span>
                )}
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h3 className="text-sm font-semibold text-gray-800 sm:text-base">
                  {p.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-gray-500 sm:text-sm">
                  {p.detail}
                </p>

                <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-bold text-gray-900 sm:text-lg">
                      ${p.price}
                    </span>
                    {p.oldPrice && (
                      <span className="text-xs text-gray-400 line-through sm:text-sm">
                        ${p.oldPrice}
                      </span>
                    )}
                  </div>
                  <Stars rating={p.rating} />
                </div>

                <button className="mt-auto w-full rounded-lg bg-yellow-500 py-2 text-xs font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white sm:text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Products;
