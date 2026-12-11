import React from "react";
import NavBar from "../components/NavBar";
import MainNavBar from "../components/MainNavBar";
import IndividualIntervalsExample from "../components/Carousel";
import Features from "../components/Features";
import Products from "../components/Products";
import About from "../components/About";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-amber-50">
      <header className="sticky top-0 z-50">
        <NavBar />
        <MainNavBar />
      </header>

      <main>
        <div id="home" className="scroll-mt-40">
          <IndividualIntervalsExample />
        </div>
        <div id="features" className="scroll-mt-40">
          <Features />
        </div>
        <div id="products" className="scroll-mt-40">
          <Products />
        </div>
        <div id="about" className="scroll-mt-40">
          <About />
        </div>
      </main>

      <div id="contact" className="scroll-mt-40">
        <Footer />
      </div>
    </div>
  );
};

export default Home;
