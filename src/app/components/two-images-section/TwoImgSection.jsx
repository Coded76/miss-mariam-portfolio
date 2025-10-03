import React from "react";
import { IoIosArrowDropright } from "react-icons/io";

const TwoImgSection = ({ projects = [] }) => {
  return (
    <>
    <div className="flex justify-center flex-col lg:flex-row  w-full h-max gap-10 text-gray-200 mb-14">
      {projects.map((project, index) => (
        <div key={index}>
          <img src={project.image} alt={project.name} />
          <div className="flex gap-3 items-center mt-6">
            <h1 className="md:text-4xl text-3xl mb-1 font-semibold">{project.name}</h1>
            <IoIosArrowDropright className="md:size-8 size-8" />
          </div>
          <p className="md:text-3xl text-2xl font-thin">{project.description}</p>
        </div>
      ))}
    </div>
    </>
  );
};

export default TwoImgSection;