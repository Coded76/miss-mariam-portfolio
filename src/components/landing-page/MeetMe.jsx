import React from "react";

const MeetMe = () => {
  return (
    <>
      <div className="w-full text-black h-max bg-[#F7E8FD]">
        <section className="w-[75%] mx-auto h-full pt-34 pb-10">
          <div className="flex flex-col md:flex-row items-center my-10">
            <div className="md:w-[45%] w-full text-center md:text-left py-10 md:py-[0px]">
              <h1 className="md:text-7xl text-5xl mb-20 font-bold">Meet me</h1>
              <p className="md:text-2xl text-xl leading-10 font-semibold">
                I&apos;m Maryam Ahmad a UI/UX Designer and Researcher with a{" "}
                <br />
                passion for creating clean, functional and retentive digital{" "}
                <br />
                experience.
              </p>
              <p className="md:text-2xl text-xl my-12 leading-10 font-semibold">
                My work experience spans across multiple industries such as{" "}
                <br />
                fintech, media tech, healthcare, e-commerce, web3, <br />
                edutech, logistic and many others. I bring clarity to complex{" "}
                <br />
                SaaS products.
              </p>
              <p className="md:text-2xl text-xl leading-10 font-semibold">
                I&apos;ve worked with multiple brands across countries. From
                local <br />
                startups to global founders, I&apos;ve worked across projects
                that <br />
                challenged me to think deeper, design smarter, and always <br />
                put users first
              </p>
              <div className="mt-15">
                <button className="bg-black md:my-[0px] my-10 text-gray-100 hover:bg-purple-600 hover:text-black hover:scale-110 transition duration-700 px-14 text-xl py-5 font-bold rounded-lg ">
                  Hire me
                </button>
              </div>
            </div>
            <div className="md:w-[55%] w-full hidden lg:block">
              <img src="/Footer.png" alt="" className="object-contain w-full" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default MeetMe;
