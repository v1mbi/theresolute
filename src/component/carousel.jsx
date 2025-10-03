// components/AutoCarousel.jsx
import { useEffect, useState, useRef } from "react";
import barclays from "../assets/images/cleaning-tent-mm.jpg";
import tentclean from "../assets/images/nice-cleaning-HI.jpg";
import cleaningmega from "../assets/images/clean-tent-mm.jpg";
import cleaninginn from "../assets/images/nice-cleaning-HI.jpg";
import bigtent from "../assets/images/clean-big-tent.jpg";
import { motion } from "framer-motion";


export default function Carousel() {
  // Duplicate images to create seamless loop
  const loopImages = [tentclean,barclays, cleaninginn,cleaningmega,tentclean,barclays, cleaninginn,cleaningmega,tentclean,barclays, cleaninginn,cleaningmega,tentclean,barclays, cleaninginn,cleaningmega];


  return (
    <div className="flex">
    <div className="relative w-full flex flex-row mt-4">
      <div className="absolute  z-10 h-96 w-full md:w-4/5 md:min-w-1/2">
        <div className="h-full  flex justify-center w-full">
          <div className="w-full p-10  bg-gradient-to-r from-white to-white flex flex-col h-full justify-center items-center ">
            <h1 className="text-7xl md:text-8xl font-dancing text-gray-500">The</h1>
            <h1 className="text-8xl md:text-9xl font-dancing text-[#45223A]">Resolute</h1>
            <div className="flex justify-end">
              <h1 className="text-gray-500 text-lg md:text-xl font-lato">Pro</h1>
              <h1 className="text-[#45223A] text-lg md:text-xl font-lato">Cleaners</h1>
            </div>
           <button className="bg-[#45223A] h-fit mt-10 font-montserrat font-semibold p-3 rounded-lg text-2xl text-white">Book Us Today →</button>
          </div>
           <div className="w-full  sm:to-transparent flex items-center justify-center bg-gradient-to-r from-white   h-full"> </div>
          
        </div>
      </div>

      <div className="absolute overflow-hidden   w-full">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ duration: 20 }}
          className="flex "
        >
          {loopImages.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Image ${index}`}
              className="h-96 w-1/2 object-cover flex-shrink-0 mx-2 rounded-2xl"
            />
          ))}
        </motion.div>
      </div>
    </div>
    </div>
  );
}
