import React, { useState } from "react";

export default function CommentComponent() {
  const message = useState({
    name: null,
    email: null,
    message: null,
  });
  return (
    <div className=" w-full h-full flex space-y-2 flex-col">
      <div className="flex flex-col ">
        <h1 className="text-xs text-[#45223A] font-semibold">Name</h1>
      <input
        
        className=" text-lg p-2 rounded-lg border-[#45223A] bg-gray-100 font-montserrat focus:border-spacing-2 focus:bg-gray-200 outline-none"
      ></input></div>
      <div className="flex flex-col ">
        <h1 className="text-xs text-[#45223A] font-semibold">Email</h1>
      <input
        
        className=" text-lg p-2 rounded-lg border-[#45223A] bg-gray-100 font-montserrat focus:border-spacing-2 focus:bg-gray-200 outline-none"
      ></input></div>
      <div className="flex flex-col h-full">
        <h1 className="text-xs text-[#45223A] font-semibold">Message</h1>
      <textarea
        
        className=" text-md  p-2 rounded-lg border-[#45223A] bg-gray-100 font-montserrat focus:border-spacing-2 focus:bg-gray-200 h-full outline-none"
      ></textarea></div>
      <button className="font-lato text-xl bg-[#45223A] w-fit mx-auto py-1 px-8 sm:px-4 rounded-lg text-white">Contact Us</button>
    </div>
  );
}
