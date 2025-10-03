import React from "react";
import ThreeDCarousel from "../component/PictureCarousel";
import DropDownMenu from "../component/DropDownMenu";
import CommentComponent from "../component/CommentComponent";
import Blog from "../component/blog";
import image from "../assets/images/dirty-tent-mm-2.jpg";

export default function AboutUsPage() {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col md:flex-row mt-10 w-full h-fit justify-center ">
        <div className=" w-full md:w-1/2 h-fit flex flex-col p-7 pb-10">
          <h1 className="text-2xl text-gray-600 font-semibold font-montserrat">
            About Us
          </h1>
          <div className="flex flex-row ">
            <h1 className="text-7xl font-cookie text-[#45223A]">Who are We</h1>
            <h1 className="text-8xl rotate-12 font-cookie text-[#45223A]">?</h1>
          </div>
          <div className="pt-5">
            <h1 className="text-lg text-gray-700 font-montserrat">
              We are a Zimbabwean-owned, client-focused cleaning services
              company with a reputation for reliability, professionalism, and
              attention to detail. With two years of hands-on industry
              experience, The Resolute has become a trusted name among
              institutions, businesses, and homeowners alike. We’ve grown not
              just through hard work, but by building lasting relationships
              based on quality and transparency.
            </h1>
          </div>
        </div>
        <div className=" mx-auto  h-96 w-3/4 md:w-1/2 flex justify-center items-center flex-col p-5">
          <div className="bg-white w-full h-full flex flex-col rounded-3xl overflow-hidden">
            <div className="w-full h-1/2  flex flex-row">
              <div className="w-1/2 h-full bg-red-700"></div>
              <div className="w-1/2 h-full bg-red-400 ml-2"></div>
            </div>
            <div className="bg-yellow-300 w-full h-1/2 mt-2"></div>
          </div>
        </div>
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
          <div className="flex flex-col sm:flex-row w-full h-fit my-24 pt-16">
            <div className="w-full sm:w-1/2 flex flex-col border-b sm:border-b-0 sm:border-r">
              <h1 className="text-6xl font-dancing ">Misson</h1>
              <h1 className="m-10 text-2xl font-montserrat">
                Empowering cleanliness and fostering a healthier, sustainable
                environment for our communities.{" "}
              </h1>
            </div>
            <div className="w-full pt-10 sm:pt-0 sm:w-1/2 flex flex-col">
              <h1 className="text-6xl font-dancing ">Vision</h1>
              <h1 className="m-10 text-2xl font-montserrat">
                Transforming spaces with expert sanitation, cleaning, fumigation
                and eco-friendly products.
              </h1>
            </div>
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

      <div className=" w-full  md:h-96 flex flex-col md:flex-row mt-10 ">
        <div className="sm:h-80 md:h-full px-10 w-full md:w-2/3  bg-white sm:px-3 space-y-10 overflow-y-auto">
          <div className=" w-full sm:h-56">
            <Blog
              image={image}
              title={
                "More Than Just Clean: Why Workplace Hygiene Speaks Louder Than Words"
              }
              message={
                "Imagine walking into a business where the floors sparkle, the air smells fresh, the restrooms are spotless, and the reception desk is free of dust. Instantly, you feel a sense of trust, safety, and professionalism. Now imagine the opposite.Cleanliness doesn’t just impact how a space looks—it shapes how people feel about your brand. A well-maintained environment tells clients and staff that your business values order, care, and excellence. On the other hand, neglected spaces send the wrong message, breeding discomfort, doubt, and sometimes, health risks."
              }
              date={"18 May 2025"}
            />
          </div>
          <div className="w-full h-56">
            <Blog
              image={image}
              title={
                "More Than Just Clean: Why Workplace Hygiene Speaks Louder Than Words"
              }
              message={
                "Imagine walking into a business where the floors sparkle, the air smells fresh, the restrooms are spotless, and the reception desk is free of dust. Instantly, you feel a sense of trust, safety, and professionalism. Now imagine the opposite.Cleanliness doesn’t just impact how a space looks—it shapes how people feel about your brand. A well-maintained environment tells clients and staff that your business values order, care, and excellence. On the other hand, neglected spaces send the wrong message, breeding discomfort, doubt, and sometimes, health risks."
              }
              date={"18 May 2025"}
            />
          </div>
        </div>
        <div className=" bg-slate-200 h-1/2 md:h-full mt-10 md:mt-0 w-full md:w-1/3 p-10">
          <CommentComponent />
        </div>
      </div>

      <div className="mt-20" />
      <div className="flex flex-col items-center space-y-5">
        <h1 className="text-3xl sm:text-4xl font-mono text-[#45223A]">
          Frequency Asked Question
        </h1>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 p-10">
          <div className="w-full border border-[#45223A] rounded-lg">
            <h1 className="text-xl font-mono p-2 border-b border-[#45223A] font-semibold">
              What type of cleaning services do we offer?
            </h1>
            <h1 className="text-md p-2 font-montserrat">
              We offer a full range of professional cleaning services including
              home cleaning, office and corporate cleaning, warehouse cleaning,
              window cleaning, carpet and upholstery cleaning, post-construction
              cleanups, and industrial tent cleaning.
            </h1>
          </div>
          <div className="w-full border border-[#45223A] rounded-lg">
            <h1 className="text-xl font-mono p-2 border-b border-[#45223A] font-semibold">
              Are our cleaning products safe for families, pets, and the environment?
            </h1>
            <h1 className="text-md p-2 font-montserrat">
              Yes. We use eco-friendly and non-toxic cleaning products that are safe for children, pets, and the environment. If you have any specific concerns or allergies, let us know and we’ll adapt accordingly.
            </h1>
          </div>
          <div className="w-full border border-[#45223A] rounded-lg">
            <h1 className="text-xl font-mono p-2 border-b border-[#45223A] font-semibold">
              How can you request a quote or site assessment?
            </h1>
            <h1 className="text-md p-2 font-montserrat">
              You can request a free quote by calling, WhatsApp messaging us, or using the form on our Contact Page. For large or complex spaces, we may recommend a site visit.
            </h1>
          </div>
          <div className="w-full border border-[#45223A] rounded-lg">
            <h1 className="text-xl font-mono p-2 border-b border-[#45223A] font-semibold">
              Do we clean on weekends or after-hours?
            </h1>
            <h1 className="text-md p-2 font-montserrat">
              Yes, we do. We understand that some environments require flexible scheduling, so we’re happy to clean on weekends, public holidays, or after business hours—by prior arrangement.
            </h1>
          </div>
          <div className="w-full border border-[#45223A] rounded-lg">
            <h1 className="text-xl font-mono p-2 border-b border-[#45223A] font-semibold">
              Can we customise a cleaning plan for your business or facility?
            </h1>
            <h1 className="text-md p-2 font-montserrat">
              Absolutely. We tailor cleaning schedules and checklists to suit your operational needs, whether it’s daily maintenance, weekly deep cleans, or occasional specialized cleaning.
            </h1>
          </div>
          <div className="w-full border border-[#45223A] rounded-lg">
            <h1 className="text-xl font-mono p-2 border-b border-[#45223A] font-semibold">
              What if you're not satisfied with the cleaning?
            </h1>
            <h1 className="text-md p-2 font-montserrat">
              Your satisfaction matters. If anything isn’t up to standard, let us know within 24 hours—we’ll return and fix it at no extra charge.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
