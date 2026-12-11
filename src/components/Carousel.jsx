import React from "react";
import Carousel from "react-bootstrap/Carousel";

const slides = [
  {
    img: "https://img.magnific.com/free-psd/new-smartphone-16-pro-social-media-cover-design-template_47987-25428.jpg?semt=ais_hybrid&w=740&q=80",
    badge: "New Arrival",
    title: "Latest Smartphones",
    text: "Brand new models at the best prices, with official warranty.",
    cta: "Shop Phones",
    interval: 4000,
  },
  {
    img: "https://images.macrumors.com/t/ZhAaKv-qbC1mYelSNZxPCJEAbHc=/1600x0/article-new/2024/09/iphone-16-pro-models-1.jpg",
    badge: "Hot Deal",
    title: "Flagship Deals",
    text: "Top-rated phones with easy installments and free delivery.",
    cta: "View Deals",
    interval: 4000,
  },
  {
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600&q=80",
    badge: "In Stock",
    title: "Accessories",
    text: "Cases, chargers and earphones for every device.",
    cta: "Browse Accessories",
    interval: 4000,
  },
];

function HeroCarousel() {
  return (
    <Carousel fade pause="hover">
      {slides.map((s) => (
        <Carousel.Item key={s.title} interval={s.interval}>
          <div className="relative h-64 w-full sm:h-80 md:h-[28rem]">
            <img
              src={s.img}
              alt={s.title}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

            <div className="absolute inset-0 flex items-center">
              <div className="mx-auto w-full max-w-6xl px-6 md:px-12">
                <span className="inline-block rounded-full bg-yellow-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-900">
                  {s.badge}
                </span>
                <h2 className="mt-3 max-w-lg text-2xl font-bold text-white sm:text-3xl md:text-5xl">
                  {s.title}
                </h2>
                <p className="mt-2 line-clamp-2 max-w-md text-sm text-gray-200 md:text-lg">
                  {s.text}
                </p>
                <button className="mt-4 rounded-full bg-yellow-500 px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-yellow-400 md:mt-5">
                  {s.cta}
                </button>
              </div>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HeroCarousel;
