"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-50 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
      
      <div className="flex items-center gap-3 sm:gap-5">
        <Image
          src="https://cdn-icons-png.flaticon.com/128/11865/11865326.png"
          alt="logo"
          width={20}
          height={20}
        />

        <div className="flex items-center gap-1">
          <h1 className="font-medium text-base sm:text-lg">ChatGPT</h1>

          <Image
            src="https://cdn-icons-png.flaticon.com/128/2985/2985150.png"
            alt="badge"
            width={16}
            height={16}
          />
        </div>
      </div>

      <div className="hidden md:flex items-center gap-4">
        <button className="w-[70px] h-[40px] bg-black text-white rounded-full text-sm">
          Log in
        </button>

        <button className="h-[40px] px-4 border border-black rounded-full text-sm">
          Sign up
        </button>
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="md:hidden flex items-center"
      >
        <Image
          src="https://cdn-icons-png.flaticon.com/128/471/471664.png"
          alt="menu"
          width={18}
          height={18}
        />
      </button>

      {open && (
        <div className="absolute top-full right-4 mt-2 w-40 bg-white shadow-md rounded-xl flex flex-col items-center py-3 gap-3 md:hidden">
          <button className="w-[80%] h-[36px] bg-black text-white rounded-full text-sm">
            Log in
          </button>

          <button className="w-[80%] h-[36px] border border-black rounded-full text-sm">
            Sign up
          </button>
        </div>
      )}
    </div>
  );
}