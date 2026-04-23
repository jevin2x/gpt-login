import React from "react";
import Image from "next/image";

export default function LoginModal() {
  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50 px-4">

      <div className="relative w-full max-w-[388px] h-[611px] bg-white rounded-[20px] shadow-lg p-6 flex flex-col gap-6">

        <button className="absolute top-4 right-4 text-[20px]">
          ✕
        </button>

        <h2 className="text-[26px] md:text-[30px] font-normal text-center mt-8">
          Log in or sign up
        </h2>

        <p className="text-center text-[14px] text-gray-600">
          You’ll get smarter responses and can <br />
          upload files, images, and more.
        </p>

        <div className="flex flex-col gap-4">

          <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 text-[15px] hover:bg-gray-100">

            <Image src="https://cdn-icons-png.flaticon.com/128/300/300221.png" alt="" width={20} height={20}/>
            Continue with Google
          </button>

          <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 text-[15px] hover:bg-gray-100">

            <Image src="https://cdn-icons-png.flaticon.com/128/0/747.png" alt="" width={20} height={20}/>
            Continue with Apple
          </button>

          <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 text-[15px] hover:bg-gray-100">

            <Image src="https://cdn-icons-png.flaticon.com/128/724/724664.png" alt="" width={20} height={20}/>
            Continue with phone
          </button>

        </div>

        <div className="flex items-center gap-3">
          <div className="h-px bg-gray-300 flex-1"></div>
          <span className="text-[12px] text-gray-500">OR</span>
          <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        <input
          type="email"
          placeholder="Email address"
          className="w-full border border-gray-300 rounded-full px-4 py-3 outline-none focus:border-black"
        />

        <button className="bg-black text-white rounded-full py-3 text-[15px] mt-auto">
          Continue
        </button>

      </div>

    </div>
  );
}