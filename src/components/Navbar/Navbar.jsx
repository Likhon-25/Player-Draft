import React from "react";
import currency from "../../assets/Currency.png";

const Navbar = () => {
  return (
    <div>
      <div className="flex items-center justify-between bg-white px-4 py-2 shadow-md">
        {/* Navbar Start */}
        <div className="flex-1">
          <a className="cursor-pointer rounded-md px-4 py-2 text-xl font-semibold transition-colors hover:bg-gray-100">
            BrandName
          </a>
        </div>

        {/* Navbar End */}
        <div className="flex items-center gap-2">
          {/* Cart Dropdown */}
          <div className="group relative">
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-gray-100 focus:outline-none">
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {/* Badge/Indicator */}
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                  8
                </span>
              </div>
            </button>

            {/* Dropdown Content */}
            <div className="invisible absolute right-0 z-10 mt-3 w-52 origin-top-right rounded-lg border bg-white p-4 shadow-xl transition-all group-focus-within:visible group-focus-within:opacity-100 opacity-0">
              <span className="block text-lg font-bold text-gray-800">
                8 Items
              </span>
              <span className="block text-blue-500">Subtotal: $999</span>
              <div className="mt-4">
                <button className="w-full rounded-md bg-blue-600 py-2 font-semibold text-white transition-colors hover:bg-blue-700">
                  View cart
                </button>
              </div>
            </div>
          </div>

          {/* Profile Dropdown */}
          <div className="group relative">
            <button className="flex justify-between items-center gap-4">
              0 Coins
              <img
                className="w-full"
                alt="User Profile"
                src={currency}
                className="h-full w-full object-cover"
              />
            </button>

            {/* Profile Menu */}
            <ul className="invisible absolute right-0 z-10 mt-3 w-52 origin-top-right rounded-lg border bg-white p-2 shadow-xl transition-all group-focus-within:visible group-focus-within:opacity-100 opacity-0">
              <li>
                <a className="flex items-center justify-between rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                  Profile
                  <span className="rounded bg-gray-200 px-2 py-0.5 text-[10px] font-medium uppercase text-gray-600">
                    New
                  </span>
                </a>
              </li>
              <li>
                <a className="block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                  Settings
                </a>
              </li>
              <li>
                <a className="block rounded-md px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer">
                  Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
