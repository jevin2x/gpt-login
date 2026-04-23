import React from "react";
import Image from "next/image";

export default function Herobanner() {
  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-md flex flex-col justify-center items-center gap-6 md:gap-[40px] z-40 px-4">

      <h1 className="text-[22px] md:text-[30px] font-medium text-center">
        Where should we begin?
      </h1>

      <div className="w-full max-w-[800px] min-h-[80px] bg-gray-100/80 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.12)] rounded-[20px] p-4 md:p-5 flex flex-col gap-3 md:gap-[15px]">

        <input
          type="text"
          placeholder="Ask anything"
          className="w-full bg-transparent outline-none text-[14px] md:text-[16px]"
        />

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 md:gap-0">

          <div className="flex flex-wrap gap-2 md:gap-[10px]">

            <div className="flex items-center gap-[5px] px-3 py-2 rounded-full hover:bg-gray-200 cursor-pointer">
              <Image src="https://cdn-icons-png.flaticon.com/128/17777/17777801.png" alt="" width={18} height={18}/>
              <span>Attach</span>
            </div>

            <div className="flex items-center gap-[5px] px-3 py-2 rounded-full hover:bg-gray-200 cursor-pointer">
              <Image src="https://cdn-icons-png.flaticon.com/128/3083/3083741.png" alt="" width={18} height={18}/>
              <span>Search</span>
            </div>

            <div className="flex items-center gap-[5px] px-3 py-2 rounded-full hover:bg-gray-200 cursor-pointer">
              <Image src="https://cdn-icons-png.flaticon.com/128/1829/1829415.png" alt="" width={18} height={18}/>
              <span>Create Image</span>
            </div>

          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 md:gap-[15px]">

            <Image
              src="https://cdn-icons-png.flaticon.com/128/709/709950.png"
              alt=""
              width={18}
              height={18}
            />

            <div className="flex items-center gap-[5px] px-3 py-2 rounded-full hover:bg-gray-200 cursor-pointer">
              <Image src="https://cdn-icons-png.flaticon.com/128/7650/7650580.png" alt="" width={18} height={18}/>
              <span>Voice</span>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}