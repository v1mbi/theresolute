import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useLocation } from "react-router-dom";

export default function DropDownMenu() {
  const location = useLocation();
  console.log(location.pathname);

  const classnames = [
    "text-white bg-[#45223A] text-md rounded-xl px-2 py-1 font-lato cursor-pointer",
    "text-gray-500 font-lato font-bold text-md md:mx-2 cursor-pointer",
  ];

  return (
    <Menu as="div" className="relative inline-block">
      <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm border border-[#45223A] font-semibold text-black inset-ring-1 inset-ring-white/5 hover:text-[#45223A]">
        Menu
        <ChevronDownIcon
          aria-hidden="true"
          className="-mr-1 size-5 text-gray-400"
        />
      </MenuButton>

      <MenuItems
        transition
        className="absolute flex justify-center right-0 z-20 backdrop-blur-xl mt-1 w-60  origin-top-right rounded-md  mx-3  outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
       
          <div className="flex flex-col rounded-lg w-full border  border-[#45223A]  items-center ml-auto p-2 space-y-2">
            <h3
              onClick={() => (window.location.href = "/home")}
              className={
                location.pathname == "/" || location.pathname == "/home"
                  ? classnames[0]
                  : classnames[1]
              }
            >
              Home
            </h3>
            <h3
              onClick={() => (window.location.href = "/about")}
              className={
                location.pathname == "/about" ? classnames[0] : classnames[1]
              }
            >
              About Us
            </h3>
            <h3
              onClick={() => (window.location.href = "/service")}
              className={
                location.pathname == "/service" ? classnames[0] : classnames[1]
              }
            >
              Services
            </h3>
            <h3
              onClick={() => (window.location.href = "/shop")}
              className={
                location.pathname == "/shop" ? classnames[0] : classnames[1]
              }
            >
              Shop
            </h3>
            <button className="hidden sm:block border-[#45223A] border-2 rounded-md p-1 font-bold text-[#45223A] ">
              Contact Us
            </button>
          </div>
       
      </MenuItems>
    </Menu>
  );
}
