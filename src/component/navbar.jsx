import React from "react";
import image from "../assets/images/logo-white.png"
import { useLocation } from "react-router-dom";
import HomePage from "../pages/HomePage";
import DropDownMenu from "./DropDownMenu";

function Navbar() {
  const location = useLocation()
  console.log(location.pathname)

  const classnames = ["text-white bg-[#45223A] text-sm sm:text-md rounded-xl px-2 py-1 font-lato cursor-pointer","text-gray-500 font-lato font-bold text-sm sm:text-md md:mx-2 cursor-pointer"]

  return (
    <div className="w-full flex flex-row p-4  ">
      <div className="flex flex-row items-center space-x-2"><img src={image} className="h-10 w-10"/><h1 className="text-[#45223A] font-signature font-bold text-2xl">Welcome</h1></div>
      <div className="ml-auto sm:hidden"><DropDownMenu/></div>
    <div className=" hidden sm:flex flex-row rounded-lg w-fit   items-center ml-auto p-2 space-x-2 sm:space-x-5 ">
      <h3 onClick={()=> window.location.href =
                                      "/home"} className={location.pathname=="/" || location.pathname=="/home"?classnames[0]:classnames[1]}>Home</h3>
      <h3 onClick={()=> window.location.href =
                                      "/about"} className={location.pathname=="/about"?classnames[0]:classnames[1]}>About Us</h3>
      <h3 onClick={()=> window.location.href =
                                      "/service"} className={location.pathname=="/service"?classnames[0]:classnames[1]}>Services</h3>
      <h3 onClick={()=> window.location.href =
                                      "/shop"} className={location.pathname=="/shop"?classnames[0]:classnames[1]}>Shop</h3>
      <button className="hidden sm:block border-[#45223A] border-2 rounded-md p-1 font-bold text-[#45223A] ">Contact Us</button>
    </div>
   
    </div>
    
    
  );
}

export default Navbar;
