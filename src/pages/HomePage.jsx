import React from "react";
import { useLoaderData } from "react-router";

import NavBar from "./../components/NavBar";
import HeroSection from "../components/HeroSection";
import FeatureTourSection from "../components/FeatureTourSection";
import WhyChooseSection from "./../components/WhyChooseSection";
import Footer from "./../components/Footer";

function HomePage() {
  const tours = useLoaderData();

  return (
    <>
      <NavBar />
      <HeroSection />
      <FeatureTourSection tours={tours} />
      <WhyChooseSection />
      <Footer />
    </>
  );
}

export default HomePage;
