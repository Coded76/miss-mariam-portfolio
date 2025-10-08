import React from "react";

const Footer = () => {
  return (
    <>
      <div className="w-full text-white h-max bg-[#54126E]">
        <section className="w-[62%] mx-auto h-full pt-34 pb-10">
          <div className="flex flex-col md:flex-row items-center my-24">
            <div className="md:w-[50%] w-full text-center lg:text-left">
             <div className="mt-10">
             <h1 className="md:text-8xl text-5xl font-semibold">Ready to <br className="hidden lg:block"/><span className="flex flex-col md:flex-row md items-center gap-10">Ship<img src="/Rectangle.png" alt="" className="hidden lg:block"/></span></h1>
             
             </div>
             <p className="md:text-2xl text-2xl my-5">Facilitating your innovation while building <br />something incredible together</p>
             <button className="px-14 rounded-lg mt-5 text-[#003930] font-semibold py-4 bg-[#F5F5DC] text-xl border hover:border-gray-100 hover:bg-purple-900 hover:text-green-400 hover:scale-110 transition duration-700">Book a Call</button>
            </div>
            <div className="md:w-[50%] w-full hidden lg:block">
              <img src="/Group20 (1).png" alt="" className="object-contain w-full" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Footer;
