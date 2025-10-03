import React from "react";
import Marquee from "react-fast-marquee";
const MyMarquee = () => {
  return (
    <>
      <Marquee
        gradient={false}
        speed={50}
        className="bg-[#54126E] text-white md:mt-20 md:text-3xl uppercase">
        <div className="grid md:grid-cols-8 grid-cols-8 items-center">
            <div className=""><img src="/Gyaan.png" alt="" /></div>
            <div className=""><img src="/Shape.png" alt="" /></div>
            <div className=""><img src="/Verge.png" alt="" /></div>
            <div className=""><img src="/Macros+.png" alt="" /></div>
            <div className=""><img src="/Gyaan.png" alt="" /></div>
            <div className=""><img src="/Shape.png" alt="" /></div>
            <div className=""><img src="/Verge.png" alt="" /></div>
            <div className=""><img src="/Macros+.png" alt="" /></div>
            
        </div>
      </Marquee>
    </>
  );
};

export default MyMarquee;
