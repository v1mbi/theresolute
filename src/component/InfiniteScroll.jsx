import { motion } from "framer-motion";

const InfiniteTextLogoScroll = ({ items, speed = 40 }) => {
  return (
    <div className=" w-fit mx-auto grid grid-cols-3 space-x-10 p-10">
      {items.map((item)=>{
        return <div class=" w-fit p-[2px] rounded-xl bg-gradient-to-b from-[#45223A]  to-gray-200">
  <div class="bg-white rounded-[calc(0.75rem-2px)] p-2">
    <div className="h-32 w-32 bg-black rounded-lg mx-auto mb-3"></div>
    <h1 className="text-center font-lato text-xl">{item.logoText}</h1>
  </div>
</div>
      })}
    </div>
  );
};

export default InfiniteTextLogoScroll;
