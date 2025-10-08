import React from "react";
import Image from "next/image";
const HeroSection = () => {
  return (
    <>
      <div className=" w-full text-black h-max bg-[#F7E8FD]">
        <section className="w-[75%] pt-14 mb-10 h-max mx-auto p-5">
          <div className="flex md:flex-row flex-col h-max justify-between items-center">
            <div className="lg:w-[50%] w-full text-center lg:text-left">
              <h1 className="lg:text-7xl text-6xl leading-20 font-bold">
                Your Design <br className="hidden md:block"/>
                Partner Mariam
              </h1>
              <p className="lg:text-3xl text-xl font-base my-8">
                Designing SaaS UX That Wins Users & Keeps Them
              </p>
              <div className="md:flex-row flex-col items-center my-10 space-y-5 hidden lg:block">
                <button className="bg-black text-gray-100 hover:bg-purple-600 hover:text-black hover:scale-110 transition duration-700 text-xl px-14 py-4 font-bold rounded-lg ">
                  Hire me
                </button>
                <h2 className="md:text-xl font-semibold text-gray-500">
                  Latest Projects
                </h2>
              </div>

              <div className="flex items-center font-mono lg:justify-start justify-center mt-18 gap-10">
                <div className="">
                  <h1 className="lg:text-4xl text-2xl font-bold">5Years</h1>
                  <p className="text-gray-400">Experience</p>
                </div>
                <div className="">
                  <h1 className="lg:text-4xl text-2xl font-bold">200+</h1>
                  <p className="text-gray-400">Clients</p>
                </div>
                <div className="">
                  <h1 className="lg:text-4xl text-2xl font-bold">99.8%</h1>
                  <p className="text-gray-400">Satisfaction</p>
                </div>
              </div>
            </div>

            <div className="lg:w-[50%] lg:block hidden">
              <img src="/Hero.png" alt="Hero" className="w-full object-contain h-96" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HeroSection;
