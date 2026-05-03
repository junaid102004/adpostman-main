"use client";

import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";

const page = () => {
  return (
    <div className="flex justify-center  mt-12 gap-4">
      <div className="relative max-w-[380px] border-t-2 border-t-[#b0ded6] border-b-2 border-b-[#d7dadd] w-full mx-auto mb-12 flex justify-center items-center">
        <div className="py-12 px-3 rounded-[10px] flex flex-col justify-center items-center">
          <span className="text-[24px] font-figtree font-bold text-theme">
            You will be missed
          </span>
          <span className="text-[16px] font-figtree text-sub-theme font-medium">
            Are you sure you want to logout?
          </span>
          <span>
            <img src="images/logout_img.png" alt="logout Image" />
          </span>
          <button className="mt-5 py-4 rounded-full bg-[#92e068] text-white text-[16px] w-full hover:font-bold">
            Logout
          </button>
          <button className="mt-5 py-2 rounded-full  text-theme text-[16px] w-full hover:font-bold">
            Cancel
          </button>
        </div>
        <div className="text-xl absolute top-4 left-5">
          <RxCross2 />
        </div>
      </div>
    </div>
  );
};

export default page;
