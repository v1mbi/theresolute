// components/InfiniteCarousel.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import barclays from "../assets/images/cleaning-tent-mm.jpg";
import tentclean from "../assets/images/nice-cleaning-HI.jpg";
import cleaningmega from "../assets/images/clean-tent-mm.jpg";
import cleaninginn from "../assets/images/nice-cleaning-HI.jpg";
import bigtent from "../assets/images/clean-big-tent.jpg";

const images = [
  tentclean,
  barclays,
  cleaninginn,
  cleaningmega,
  tentclean,
  barclays,
  cleaninginn,
  cleaningmega,
  tentclean,
  barclays,
  cleaninginn,
  cleaningmega,
  tentclean,
  barclays,
  cleaninginn,
  cleaningmega,
];

export default function ThreeDCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-96 mx-auto flex items-center justify-center overflow-hidden ">
      <AnimatePresence>
        {images.map((src, i) => {
          const offset = i - activeIndex;

          if (Math.abs(offset) > 1) return null;

          const zIndex = 10 - Math.abs(offset);
          const scale = offset === 0 ? 1 : 0.8;
          const rotateY = offset * 45;
          const translateX = offset * 350;
          const opacity = offset === 0 ? 1 : 0.7;

          return (
            <motion.img
              key={i}
              src={src}
              alt={`carousel-${i}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                x: translateX,
                scale: scale,
                rotateY: rotateY,
                opacity: opacity,
                zIndex: zIndex,
              }}
              exit={{ opacity: 0, scale: 0.7, x: translateX * 1.2, }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute w-full sm:w-1/2 h-full object-cover rounded-xl shadow-xl"
              style={{ perspective: 1000 }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
