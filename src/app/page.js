"use client";
import React from "react";
import Footer from "./components/Footer/Footer";
import HeroSection from "./components/landing-page/HeroSection";
import MeetMe from "./components/landing-page/MeetMe";
import MyServices from "./components/landing-page/MyServices";
import SubHeroSection from "./components/landing-page/SubHeroSection";
import Testimonial from "./components/landing-page/Testimonial";

const page = () => {
  return (
    <>
      <HeroSection />
      <SubHeroSection />
      <MeetMe />
      <MyServices />
      <Testimonial />
      <Footer />
      
    </>
  );
};

export default page;
