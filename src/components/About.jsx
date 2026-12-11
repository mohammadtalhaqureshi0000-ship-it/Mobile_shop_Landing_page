import React from "react";

const About = () => {
  return (
    <section className="bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-200 py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl md:text-4xl">
          About Me
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-yellow-600" />

        <span className="mt-8 inline-block rounded-full bg-gray-900 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-yellow-400">
          Full Stack Developer
        </span>

        <p className="mt-6 text-sm leading-relaxed text-gray-700 sm:text-base md:text-lg">
          I'm a full stack developer with a strong grip on frontend development.
          I build fast, responsive interfaces using JavaScript, React, Tailwind
          CSS and more, and I connect them to real data through API integration.
          I'm continuing to grow on the backend side, learning Node.js, MongoDB
          and more, so I can take a project from the user interface all the way
          to the database.
        </p>
      </div>
    </section>
  );
};

export default About;
