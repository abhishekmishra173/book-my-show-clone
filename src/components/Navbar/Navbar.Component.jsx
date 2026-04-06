import React from "react";
import { BiChevronDown, BiMenu, BiSearch } from "react-icons/bi";
import { Link } from "react-router-dom";


function NavSm() {
  return (
    <>
      <div className="text-white flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          {/* Logo for Small Screens */}
          <div style={{ width: "40px", height: "40px", flexShrink: 0 }}>
            <img
              src="https://www.logoshape.com/wp-content/uploads/2025/08/bookmyshow-svg-logo_logoshape.png"
              alt="logo"
              style={{
                width: "250px",
                height: "100px",
                objectFit: "contain",
                paddingBottom: "50px",
              }}
            />
          </div>
          <div>
            <h3 className="text-xl font-bold">It All Starts Here!</h3>
            <span className="text-gray-400 text-xs flex items-center cursor-pointer hover:text-white">
              Chakan-Pune <BiChevronDown />
            </span>
          </div>
        </div>
        <div className="w-8 h-8">
          <BiSearch className="w-full h-full" />
        </div>
      </div>
    </>
  );
}

function NavMd() {
  return (
    <>
      <div className="w-full flex items-center gap-3">
        {/* Logo for Medium Screens */}
        <div style={{ width: "40px", height: "40px", flexShrink: 0 }}>
          <img
            src="https://www.logoshape.com/wp-content/uploads/2025/08/bookmyshow-svg-logo_logoshape.png"
            alt="logo"
            style={{
              width: "250px",
              height: "100px",
              objectFit: "contain",
              paddingBottom: "50px",
            }}
          />
        </div>

        {/* Search Bar */}
        <div className="w-full flex items-center gap-3 bg-white px-3 py-1 rounded-md">
          <BiSearch style={{ color: "gray" }} />
          <input
            type="search"
            className="w-full bg-transparent border-none focus:outline-none"
            placeholder="Search for movies, events, plays, sports and activities"
          />
        </div>
      </div>
    </>
  );
}

function NavLg() {
  return (
    <>
      <div className="container flex mx-auto px-4 items-center justify-between">
        <div className="flex items-center w-1/2 gap-3">
          {/* Logo for Large Screens */}
          <div style={{ width: "48px", height: "48px", flexShrink: 0 }}>
            <img
              src="https://www.logoshape.com/wp-content/uploads/2025/08/bookmyshow-svg-logo_logoshape.png"
              alt="logo"
              style={{
                width: "250px",
                height: "100px",
                objectFit: "contain",
                paddingBottom:"50px", 
                
              }}
            />
          </div>

          <div className="w-full flex items-center gap-3 bg-white px-3 py-1 rounded-md">
            <BiSearch style={{ color: "gray" }} />
            <input
              type="search"
              className="w-full bg-transparent border-none focus:outline-none"
              placeholder="Search for movies, events, plays, sports and activities"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-300 text-base flex items-center cursor-pointer hover:text-white">
            Chakan-Pune <BiChevronDown />
          </span>
          <button className="bg-red-600 text-white px-2 py-1 text-sm rounded">
            Sign In
          </button>
          <div className="w-8 h-8 text-white">
            <BiMenu className="w-full h-full" />
          </div>
        </div>
      </div>
    </>
  );
}

const NavbarComponent = () => {
  return (
    <nav style={{ backgroundColor: "#2c3248" }} className="px-4 py-3">
      <div className="md:hidden">
        <NavSm />
      </div>
      <div className="hidden md:flex lg:hidden">
        <NavMd />
      </div>
      <div className="hidden md:hidden lg:flex">
        <NavLg />
      </div>
    </nav>
  );
};

export default NavbarComponent;
