import React from "react";
import Carousel from "../component/carousel";
import tentclean from "../assets/images/nice-cleaning-HI.jpg";
import InfiniteCarousel from "../component/PictureCarousel";
import map from "../assets/images/map.png";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarDateRangeIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import ThreeDCarousel from "../component/PictureCarousel";
import CommentComponent from "../component/CommentComponent";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full mx-auto">
      <div className="md:mt-10">
        <Carousel />
      </div>
      <div className="h-15 mt-96 bg-black" />
      <div className=" mt-40 h-15 sm:mt-20 bg-black" />

      <div className=" flex flex-col-reverse sm:flex-row sm:pl-10 ">
        <motion.div
          initial={{ opacity: 0, scale: 1, x: -100 }}
          whileInView={{
            opacity: 1,
            scale: 1,
            x: 0,
            transition: { duration: 1 },
          }}
          viewport={{ once: true }}
          className=" sm:w-1/3 "
        >
          <h1 className="font-dancing text-2xl px-5">Talk to Us</h1>
          <div className="p-5 ">
            <CommentComponent />
          </div>
        </motion.div>{" "}
        <motion.div
          initial={{ opacity: 0, scale: 1, y: 200 }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 1 },
          }}
          viewport={{ once: true }}
          className="w-full sm:block flex flex-col items-center justify-center    px-10 space-y-5"
        >
          <h1 className="text-4xl font-montserrat font-semibold text-[#45223A] text-center sm:text-start bg-white">
            What makes us Different?
          </h1>
          <h1 className="w-5/6 text-sm text-center font-montserrat text-gray-600">
            "At The Resolute, we believe that a clean environment is more than
            just visually appealing—it’s the cornerstone of well-being,
            productivity, and peace of mind. A spotless space fosters clarity,
            reduces stress, and empowers individuals to perform at their best,
            whether at home or in the workplace. Our commitment to cleanliness
            goes beyond surface-level shine; we create hygienic, organized, and
            uplifting environments that support healthier lifestyles, sharper
            focus, and lasting impressions. Through eco-conscious practices,
            tailored cleaning solutions, and a team dedicated to excellence, we
            help our clients reclaim their time, elevate their spaces, and
            experience the transformative power of true cleanliness."
          </h1>
        </motion.div>
      </div>

      <div class="relative bg-[#45223A] text-white">
        <svg
          class="absolute top-0 left-0 w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,64L48,85.3C96,107,192,149,288,160C384,171,480,149,576,122.7C672,96,768,64,864,69.3C960,75,1056,117,1152,122.7C1248,128,1344,96,1392,80L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>

        <div class="relative z-10 px-6 py-20 text-center">
          <h1 className="mt-20 text-6xl sm:text-7xl font-signature">
            What we offer
          </h1>
          <div className=" grid gap-y-5 md:p-20  md:gap-x-8 sm:grid-cols-2  md:w-full items-center justify-center   space-x-2  ">
            <div className="hidden"></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: -350 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                x: 0,
                transition: { duration: 0.5 },
              }}
              viewport={{ once: true }}
              className="border-2 rounded-md border-[#45223A] h-full  justify-center p-4   "
            >
              <h1 className="text-2xl font-lato pt-4 text-white mb-3 text-center">
                Tailored Solutions
              </h1>
              <h1 className="w-full text-xs text-center px-5 font-montserrat">
                Our cleaning plans are thoughtfully customised to align with
                your unique schedule, lifestyle, and operational needs. Whether
                you require early-morning touch-ups, after-hours deep cleans, or
                weekend refreshes, we adapt our services to fit seamlessly into
                your routine. We understand that every home and business
                operates on its own rhythm, which is why our flexible scheduling
                ensures minimal disruption and maximum convenience. From
                one-time appointments to recurring plans, our team works closely
                with you to create a cleaning strategy that’s efficient,
                reliable, and perfectly timed—so your space stays pristine
                without ever getting in the way.
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: 350 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                x: 0,
                transition: { duration: 0.5 },
              }}
              viewport={{ once: true }}
              className="border-2 rounded-md border-[#45223A] h-full  justify-center p-4   "
            >
              <h1 className="text-2xl text-white font-lato pt-4 mb-3 text-center">
                Expert Team
              </h1>
              <h1 className="w-full text-xs font-montserrat text-center px-5">
                Our team is composed of highly trained professionals who bring
                both skill and integrity to every space they touch. Each member
                undergoes rigorous training to meet our exacting standards and
                is thoroughly background-checked to ensure your safety and peace
                of mind. But it doesn’t stop there—our cleaners are handpicked
                for their dedication to excellence, attention to detail, and
                pride in their work. Whether it’s a routine clean or a
                specialized service, you can trust that The Resolute team will
                deliver with precision, discretion, and a genuine commitment to
                making your environment shine.
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: -350 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                x: 0,
                transition: { duration: 1 },
              }}
              viewport={{ once: true }}
              className="border-2 rounded-md border-[#45223A] h-full  justify-center p-4  "
            >
              <h1 className="text-2xl text-white mb-3 pt-4 font-lato text-center">
                Eco-Conscious Approach
              </h1>
              <h1 className="text-xs font-montserrat px-5 text-center">
                We use environmentally friendly products and sustainable
                practices because we believe that true cleanliness shouldn’t
                come at the cost of the planet. Every solution we apply is
                carefully selected to be safe for your space, your health, and
                the environment—free from harsh chemicals and unnecessary waste.
                Our cleaning methods prioritize water conservation,
                biodegradable formulas, and reusable materials wherever
                possible. By integrating green practices into every step of our
                process, we help you maintain a spotless space while
                contributing to a healthier, more sustainable future for our
                communities.
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: 350 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                x: 0,
                transition: { duration: 1 },
              }}
              viewport={{ once: true }}
              className="border-2 rounded-md border-[#45223A] h-full  justify-center p-4 "
            >
              <h1 className="text-2xl pt-4 text-white text-center mb-3 font-lato">
                Satisfaction Guaranteed
              </h1>
              <h1 className="font-montserrat text-xs text-center px-5">
                Your happiness is our highest priority. We don’t just aim to
                meet expectations—we’re committed to exceeding them with every
                clean. If something isn’t quite right, we won’t rest until it
                is. Our satisfaction guarantee means you can count on us to
                listen, respond, and resolve any concerns swiftly and
                professionally. Because at The Resolute, we believe that trust
                is built through consistency, care, and a relentless pursuit of
                excellence—every time, without exception.
              </h1>
            </motion.div>
          </div>
        </div>

        <svg
          class="absolute bottom-0 left-0 w-full rotate-180"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,64L48,85.3C96,107,192,149,288,160C384,171,480,149,576,122.7C672,96,768,64,864,69.3C960,75,1056,117,1152,122.7C1248,128,1344,96,1392,80L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
      </div>

      <div className=" mt-20 flex ">
        <div className="  flex flex-col m-3 md:mx-auto pl-5 h-fit  rounded bg-white  w-5/6">
          <div className="  flex flex-row">
            <div className="w-full flex flex-col justify-center items-center">
              <motion.div
                initial={{ opacity: 0, scale: 1, y: 50 }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                }}
                viewport={{ once: true }}
                className="flex flex-row space-x-2 mt-4"
              >
                <h1 className="text-4xl font-montserrat font-semibold text-gray-600">
                  Our{" "}
                </h1>
                <h1 className="text-4xl font-montserrat font-semibold italic text-[#45223A]">
                  Service
                </h1>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 1, y: 50 }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: { duration: 2 },
                }}
                viewport={{ once: true }}
                className="italic font-cookie text-lg mb-10"
              >
                Comprehensive Cleaning Solutions for Every Need
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 1, y: 50 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 5 },
              }}
              viewport={{ once: true }}
              className="ml-auto mr-24"
            >
              <div className="absolute h-24 w-24 mt-2 ml-3 rotate-12 bg-black"></div>
              <div className="absolute h-24 w-24 mt-10 ml-12 -rotate-6 bg-red-500"></div>
              <div className="absolute h-24 w-24 mt-24 ml-4 rotate-12  bg-yellow-400"></div>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 2 },
            }}
            viewport={{ once: true }}
            className=" flex flex-col mt-5"
          >
            <div className="flex flex-row space-x-1 items-center">
              <h1 className="text-2xl font-bold">→</h1>
              <h1 className="text-xl font-montserrat font-semibold text-[#45223A]">
                Warehouse Cleaning
              </h1>
            </div>
            <h1 className="mx-10 pr-14 w-5/6 text-gray-700 font-montserrat">
              Maintain a safe, organised and hygienic environment with our
              specialised cleaning services.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 2 },
            }}
            viewport={{ once: true }}
            className=" flex flex-col mt-5"
          >
            <div className="flex flex-row space-x-1 items-center">
              <h1 className="text-2xl font-bold">→</h1>
              <h1 className="text-xl font-montserrat font-semibold text-[#45223A]">
                Upholstery Cleaning
              </h1>
            </div>
            <h1 className="mx-10 w-5/6 text-gray-700 font-montserrat">
              Revitalise your furniture and extend its life with our deep
              upholstery cleaning solutions
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 2 },
            }}
            viewport={{ once: true }}
            className=" flex flex-col mt-5"
          >
            <div className="flex flex-row space-x-1 items-center">
              <h1 className="text-2xl font-bold">→</h1>
              <h1 className="text-xl font-montserrat font-semibold text-[#45223A]">
                Corporate & Office Cleaning
              </h1>
            </div>
            <h1 className="mx-10 w-5/6 text-gray-700 font-montserrat">
              Create a productive, healthy workspace with our tailored office
              and corporate cleaning packages
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 2 },
            }}
            viewport={{ once: true }}
            className=" flex flex-col mt-5"
          >
            <div className="flex flex-row space-x-1 items-center">
              <h1 className="text-2xl font-bold">→</h1>
              <h1 className="text-xl font-montserrat font-semibold text-[#45223A]">
                Window Cleaning
              </h1>
            </div>
            <h1 className="mx-10 w-5/6 text-gray-700 font-montserrat">
              Enjoy streak-free, crystal-clear windows for your home or
              business.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 2 },
            }}
            viewport={{ once: true }}
            className=" flex flex-col mt-5"
          >
            <div className="flex flex-row space-x-1 items-center">
              <h1 className="text-2xl font-bold">→</h1>
              <h1 className="text-xl font-montserrat font-semibold text-[#45223A]">
                Post-Construction Cleaning
              </h1>
            </div>
            <h1 className="mx-10 w-5/6 text-gray-700 font-montserrat">
              We handle the mess after construction, leaving your new space
              move-in ready.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 2 },
            }}
            viewport={{ once: true }}
            className=" flex flex-col mt-5 mb-16"
          >
            <div className="flex flex-row space-x-1 items-center">
              <h1 className="text-2xl font-bold">→</h1>
              <h1 className="text-xl font-montserrat font-semibold text-[#45223A]">
                Residential Cleaning
              </h1>
            </div>
            <h1 className="mx-10 w-5/6 text-gray-700 font-montserrat">
              From regular housekeeping to deep cleans, we make your home shine.
            </h1>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1, y: 100 }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.5 },
        }}
        viewport={{ once: true }}
        className="flex flex-row space-x-2 mb-10 mt-20  mx-auto"
      >
        <h1 className="text-4xl font-lato">Contact</h1>
        <h1 className="text-4xl font-dancing font-bold text-[#45223A]">Us</h1>
        <button className="text-2xl font-mono bg-[#45223A] px-2 rounded-lg text-white">
          Book Us
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 1, y: 200 }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 1 },
        }}
        viewport={{ once: true }}
        className="w-11/12 mb-4 md:w-5/6 h-fit border mx-auto flex flex-col md:flex-row rounded-2xl overflow-hidden"
      >
        <div className="w-full md:w-1/2 h-full bg-gray-400">
          <img src={map} className="h-full" />
        </div>
        <div className="w-full md:w-1/2 h-full  p-5">
          <h1 className="flex justify-center text-xl text-[#45223A] font-montserrat">
            Visit us at our location
          </h1>
          <h1 className="text-sm font-lato text-gray-600 p-2">
            where your cleaning challenges are met with reliable, professional
            solutions.
          </h1>
          <div className="mt-10 space-y-2">
            <div className="flex flex-row items-center space-x-3">
              <MapPinIcon className="w-5 h-5 text-[#45223A]" />
              <h1 className="font-montserrat">
                49 Pallas House 50, 4th Street, Mutare, Zimbabwe
              </h1>
            </div>

            <div className="flex flex-row items-center space-x-3">
              <PhoneIcon className="w-5 h-5 text-[#45223A]" />
              <h1 className="font-montserrat">+263 77 369 6733</h1>
            </div>
            <div className="flex flex-row items-center space-x-3">
              <EnvelopeIcon className="w-5 h-5 text-[#45223A]" />
              <h1 className="font-montserrat">
                rebekahmuzvazva @theresolute.co.zw
              </h1>
            </div>
            <div className="flex flex-col items-center space-y-4 px-5 pt-5">
              <h1 className="text-xl font-montserrat font-bold text-[#45223A]">
                Open Hours
              </h1>
              <div className="grid grid-cols-2 w-full border border-[#45223A] rounded-md p-2">
                <div>
                  <h1 className="text-lg font-mono text-white bg-[#45223A] w-fit px-3 rounded-xl">
                    Mon - Fri
                  </h1>
                  <div className="flex flex-row items-center space-x-2">
                    <ClockIcon className="w-5 h-5 text-[#45223A]" />
                    <h1 className="text-gray-600">07:00 - 17:00</h1>
                  </div>
                  <div></div>
                  <div></div>
                </div>
                <div>
                  <h1 className="font-mono text-lg text-white bg-[#45223A] w-fit px-3 rounded-xl">
                    Sun
                  </h1>
                  <div className="flex flex-row items-center space-x-2">
                    <ClockIcon className="w-5 h-5 text-[#45223A]" />
                    <h1>09:00 - 15:00</h1>
                  </div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
