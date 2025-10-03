import React from "react";
import WavyHero from "../component/WavyDiv";
import InfiniteTextLogoScroll from "../component/InfiniteScroll";

export default function ServicePage() {
  const items = [
    {
      logoText: "React",
      image: "/images/react-app.png",
    },
    {
      logoText: "Tailwind",
      image: "/images/tailwind-ui.png",
    },
    {
      logoText: "Django",
      image: "/images/django-dashboard.png",
    },
  ];

  return (
    <div className="">
      <WavyHero />
      <div className="bg-[#45223A] shadow-lg flex flex-col">
        <div className="flex flex-row items-center space-x-2 justify-center">
          <div className="border w-20 h-0" />
          <h1 className="text-white text-lg">Why choose us</h1>
          <div className="border w-20 h-0" />
        </div>
        <div className="grid sm:grid-cols-3 sm:items-center space-y-10 space-x-10 p-10">
          <div className="flex flex-col space-y-2">
            <h1 className="text-lg items-center font-mono font-bold text-white text-center ">
              Unmatched Professionalism & Experience
            </h1>
            <h1 className="text-sm text-center font-montserrat text-gray-300">
              With years of hands-on expertise in the cleaning industry, we
              bring a level of precision and reliability that sets us apart. Our
              team is trained to handle everything from routine maintenance to
              deep cleaning projects, always using industry-approved techniques
              and eco-friendly products. Whether it's a sparkling office space
              or a spotless home, we treat every job with the same care and
              commitment to excellence.
            </h1>
          </div>
          <div className="flex flex-col space-y-2">
            <h1 className="text-lg items-center font-mono font-bold text-white text-center ">
              Trust, Transparency & Total Peace of Mind
            </h1>
            <h1 className="text-sm text-center font-montserrat text-gray-300">
              Your space is personal, and we treat it with the respect it
              deserves. Our vetted, insured professionals follow strict security
              protocols and arrive fully equipped, so you never have to worry
              about safety or supplies. We pride ourselves on clear
              communication, punctuality, and consistent results. When you
              choose us, you're not just hiring a cleaning service—you’re
              gaining a dependable partner who values your peace of mind.
            </h1>
          </div>
          <div className="flex flex-col space-y-2">
            <h1 className="text-lg items-center font-mono font-bold text-white text-center ">
              Tailored Solutions for Every Space
            </h1>
            <h1 className="text-sm text-center font-montserrat text-gray-300">
              We understand that no two spaces are alike. That’s why we offer
              customized cleaning plans designed around your specific needs,
              schedule, and budget. From flexible one-time cleanups to recurring
              services, we adapt to your lifestyle or business operations. Our
              goal is simple: to make your environment healthier, more inviting,
              and stress-free—without you lifting a finger
            </h1>
          </div>
        </div>
      </div>
      <div className="h-10 w-full bg-[#45223A] bg-gradient-to-b from-[#45223A] to-white backdrop-blur-lg"></div>
      <div className=" flex flex-col items-center">
        <div className=" p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="flex justify-center my-auto pr-20">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600  mt-20 ml-20  -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Warehouse Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              Keep your operations running smoothly with our specialized
              warehouse cleaning. We tackle dust, debris, and spills, ensuring a
              safe, organized, and compliant environment. Our team works around
              your schedule to minimize disruption and maximize efficiency.
            </h1>
          </div>
          <div className="h-48 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>
        </div>

        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Upholstery Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              Revitalize your furniture and extend its lifespan with our deep
              upholstery cleaning. We remove stains, allergens, and odors from
              sofas, chairs, and office furniture, using gentle yet effective
              methods that are safe for your family, staff, and clients.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
          <div className="flex justify-center my-auto">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
        </div>
        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="flex justify-center my-auto">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Corporate and Office Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              A clean office is a productive office. Our corporate cleaning
              services are tailored to your business hours and needs, from daily
              maintenance to deep cleaning. We focus on high-touch areas,
              restrooms, kitchens, and workspaces to create a healthy, welcoming
              environment for your team and visitors.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
        </div>

        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Industrial Window Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              Our industrial window cleaning service tackles high-rise glass,
              louvres, and grime-covered panels using safe-access systems and
              streak-free techniques to restore visibility, light, and
              professionalism to your facility.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
          <div className="flex my-auto justify-center">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
        </div>
        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="flex justify-center my-auto">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Home Window Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              Say goodbye to dull, dusty windows. Our professional home window
              cleaning service removes grime and stains, brightens your space,
              and delivers a streak-free, crystal-clear finish—inside and out.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
        </div>

        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Post-Construction Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              Construction projects leave behind dust and debris—let us handle
              the mess. Our post-construction cleaning team removes all traces
              of construction, from fine dust to paint splatters, making your
              new or renovated space move-in ready.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
          <div className="flex justify-center my-auto">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
        </div>
        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="flex justify-center my-auto">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Residential Cleaning
            </h1>
            <h1 className="text-lg font-montserrat">
              Enjoy more free time and a spotless home with our residential
              cleaning services. Whether you need a one-time deep clean, regular
              housekeeping, or move-in/move-out cleaning, we customize our
              approach to fit your lifestyle and preferences.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
        </div>

        <div className="p-20 grid grid-cols-1 space-y-10 md:grid-cols-2">
          <div className="h-full items-end ">
            <h1 className="text-3xl font-lato mb-8 text-[#45223A]">
              Mobile Car Wash and Detailing
            </h1>
            <h1 className="text-lg font-montserrat">
              Our mobile car wash and detailing service brings
              professional-grade cleaning right to your doorstep. From exterior
              washes and tyre shine to interior vacuuming, upholstery care, and
              dashboard polishing, we restore your car’s look and feel inside
              and out. Enjoy showroom-level results with zero disruption to your
              day.
            </h1>
                      <div className="h-48 mt-10 space-x-3 rounded-xl overflow-hidden md:hidden flex"><div className="w-1/2 h-full bg-red-600"></div><div className="w-1/2 h-full bg-orange-500"></div></div>

          </div>
          <div className="flex justify-center my-auto">
            <div className=" bg-orange-500 hidden md:block h-40 w-40 lg:w-60 lg:h-60 rotate-12"></div>
            <div className="absolute bg-green-600 mt-20 ml-20 -rotate-12 hidden md:block h-40 w-40 lg:w-60 lg:h-60"></div>
          </div>
        </div>
      </div>

      <h1 className="text-7xl font-cookie text-center text-gray-400 m-10 mb-20">
        More on our Service
      </h1>
      <div className="grid md:grid-cols-2 space-x-4 items-center  ">
        <h1 className="text-4xl  md:border-b-0  md:text-5xl w-5/6 mx-auto md:ml-auto text-center  md:text-end font-lato text-[#45223A]">
          Comprehensive Cleaning Services
        </h1>
        <div className="space-y-3 flex md:block md:border-l-4 p-4 border-[#45223A] md:w-2/3 ">
          <h1 className="text-xl my-auto w-1/2 md:w-full md:my-0 md:text-3xl font-lato text-end md:text-start pr-4">
            Tailored for Every Space and Every Need
          </h1>
          <h1 className="text-sm w-full font-montserrat border-l-2 md:border-l-0 border-l-[#45223A] pl-5 md:pl-0 text-gray-600">
            At Resolute Cleaning Company, we offer a full spectrum of cleaning
            solutions designed to meet the highest standards of hygiene, safety,
            and presentation. Explore our services below and discover how we can
            make your environment shine.
          </h1>
        </div>
      </div>
      <div className="md:hidden mt-20" >
       <div className="grid md:grid-cols-2 space-x-4 items-center  ">
        <h1 className="text-4xl  md:border-b-0  md:text-5xl w-5/6 mx-auto md:ml-auto text-center  md:text-end font-lato text-[#45223A]">
          Providing Exceptional Services
        </h1>
        <div className="space-y-3 flex flex-row-reverse md:block md:border-l-4 p-4 border-[#45223A] md:w-2/3 ">
          <h1 className="text-xl w-1/2 md:w-full my-auto md:my-0 md:text-3xl font-lato text-end md:text-start pr-4 ">
            Across All Sectors
          </h1>
          <h1 className="text-sm w-full font-montserrat border-r-2 md:border-r-0 border-r-[#45223A] pl-5 md:pl-0 text-gray-600">
            We collaborate with businesses and institutions to create clean,
            safe, sustainable environments. our customised cleaning solutions
            ensure compliance, efficiency, and long-term value. This allows our
            clients to concentrate on their core operations without distraction.
            Whether you need routine maintenance, deep cleaning, or high-stakes
            post-construction cleanup, we approach every project with precision,
            eco-friendly methods, and professionalism.
          </h1>
        </div>
      </div></div>
      
      <div className="w-1/5 border mt-10 mx-auto "></div>
      <div className="hidden md:block">
      <div className="grid grid-cols-2 space-x-4 items-center mt-10  ">
        <div className="ml-auto space-y-3 p-4  w-2/3 ">
          <h1 className="text-3xl font-lato">Across All Sectors</h1>
          <h1 className="text-sm w-full font-montserrat text-gray-600">
            We collaborate with businesses and institutions to create clean,
            safe, sustainable environments. our customised cleaning solutions
            ensure compliance, efficiency, and long-term value. This allows our
            clients to concentrate on their core operations without distraction.
            Whether you need routine maintenance, deep cleaning, or high-stakes
            post-construction cleanup, we approach every project with precision,
            eco-friendly methods, and professionalism.
          </h1>
        </div>
        <div className="border-l-4 h-full border-[#45223A] flex items-center p-4">
          <h1 className="text-5xl w-5/6  mr-auto text-start font-lato text-[#45223A] ">
            Providing Exceptional Services
          </h1>
        </div>
      </div>
      </div>
      <h1 className="w-full text-center mt-28 text-8xl font-cookie">
        Our Clients
      </h1>
      <div className="py-10">
        <InfiniteTextLogoScroll items={items} speed={20} />
      </div>
    </div>
  );
}
