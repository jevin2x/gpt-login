import React from "react";
import Image from "next/image";

export default function Navigation() {
  return (
    <div className="relative z-50 flex items-center justify-between px-[31px] py-[17px]">

      <div className="flex items-center gap-[20px]">
        <Image
          src="https://cdn-icons-png.flaticon.com/128/11865/11865326.png"
          alt="logo"
          width={20}
          height={20}
        />

        <div className="flex items-center gap-[5px]">
          <h1 className="font-medium text-[18px]">ChatGPT</h1>

          <Image
            src="https://cdn-icons-png.flaticon.com/128/2985/2985150.png"
           alt="badge"
            width={18}
            height={18}
          />
        </div>
      </div>

     
      <div className="flex items-center gap-[20px]">
        <button className="w-[70px] h-[40px] bg-black text-white rounded-full">
          Log in
        </button>

        <button className="h-[40px] px-[20px] border border-black rounded-full">
          Sign up for free
        </button>

        <Image
          src="https://cdn-icons-png.flaticon.com/128/471/471664.png"
          alt="menu"
          width={18}
          height={18}
        />
      </div>
    </div>
  );
}