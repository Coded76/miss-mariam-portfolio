import React from "react";
import { IoIosArrowDropright } from "react-icons/io";
import TwoImgSection from "../two-images-section/TwoImgSection";
import MyMarquee from "../marqee/Marquee";
const SubHeroSection = () => {
  return (
    <section className="w-full min-h-screen">
      <div className="bg-[#54126E] bg-fill bg-center w-full mx-auto h-full bg-no-repeat py-40">
        <div className="w-[62%] mx-auto pt-50">
          <img src="/FIrs+BackgroundColor.png" alt="" />
          <div className="mt-28 mb-20">
            <h1 className="md:text-5xl text-3xl font-bold text-gray-200 mb-3">
              Projects
            </h1>
            <hr className="my-5 border-t-4 border-purple-300 w-full" />
          </div>

          <TwoImgSection
            projects={[
              {
                name: "Seapay",
                description: "Currencies Conversion Web Application",
                image: "/Container+BackgroundColor 10.png",
              },
              {
                name: "Stocky",
                description: "A Trading Application",
                image: "/Container+BackgroundColor 2.png",
              },
            ]}
          />

          <TwoImgSection
            projects={[
              {
                name: "Fauxia",
                description: "Modest Fashion E-commerce Design",
                image: "/Container+BackgroundColor.png",
              },
              {
                name: "God Faith",
                description: "A Charity Website",
                image: "/Container+BackgroundColor 4.png",
              },
            ]}
          />

          <TwoImgSection
            projects={[
              {
                name: "Beta",
                description: "A SaaS task Management",
                image: "/Frame 41.png",
              },
              {
                name: "XtraDream",
                description: "CRM Platform",
                image: "/Frame  20.png",
              },
            ]}
          />
          <TwoImgSection
            projects={[
              {
                name: "CryptoBite",
                description: "A Crypto Trading Platform",
                image: "/Container+BackgroundColor 5.png",
              },
              {
                name: "Treatwise AI",
                description: "An AI Medical Diagnosis Web App.",
                image: "/Frame 50.png",
              },
            ]}
          />
          <MyMarquee />

        </div>
      </div>
    </section>
  );
};

export default SubHeroSection;
