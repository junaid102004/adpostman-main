"use client";

import React, { useEffect, useState } from "react";
import { MaterialSymbolsShieldQuestionOutline } from "@/icons/MaterialSymbolsShieldQuestionOutline";

const page = () => {
  return (
    <div className="flex flex-col md:grid grid-cols-12  mt-12 gap-12">
      <div className=" flex flex-col  md:col-span-6">
        <div className="flex flex flex-col cxs:flex-row   shadow-allside rounded-[18px] px-4 py-8 gap-4  overflow-hidden">
          <div className="text-theme text-[40px]">
            <MaterialSymbolsShieldQuestionOutline />
          </div>
          <div>
            <h4 className="text-theme text-[20px] font-bold pb-2">
              Help Center
            </h4>
            <p className="text-sub-theme text-[16px] font-lexend font-normal leading-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's .
            </p>
          <div className="w-full flex justify-end mr-4">
            <button type="button" className="bg-theme-orange text-white text-[12px] mt-3 py-2 px-8 rounded-[8px]">Help </button>
          </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:col-span-6">
        <div className="flex flex-col cxs:flex-row  shadow-allside rounded-[18px] px-4 py-8 gap-4  overflow-hidden">
          <div className="text-theme text-[40px]">
            <MaterialSymbolsShieldQuestionOutline />
          </div>
          <div>
            <h4 className="text-theme text-[20px] font-bold pb-2">
              FAQ
            </h4>
            <p className="text-sub-theme text-[16px] leading-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's .
            </p>
          <div className="w-full flex justify-end mr-4">
            <button type="button" className="bg-theme-orange text-white text-[12px] mt-3 py-2 px-8 rounded-[8px]">FAQ</button>
          </div>
          </div>
        </div>
      </div>


      <div className="flex flex-col md:col-span-6">
        <div className="flex flex-col cxs:flex-row  shadow-allside rounded-[18px] px-4 py-8 gap-4  overflow-hidden">
          <div className="text-theme text-[40px]">
            <MaterialSymbolsShieldQuestionOutline />
          </div>
          <div>
            <h4 className="text-theme text-[20px] font-bold pb-2">
             Contact Us
            </h4>
            <p className="text-sub-theme text-[16px] leading-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's .
            </p>
          <div className="w-full flex justify-end mr-4">
            <button type="button" className="bg-theme-orange mt-3 text-white text-[12px] py-2 px-8 rounded-[8px]">Contact</button>
          </div>
          </div>
        </div>
      </div>


      <div className="flex flex-col md:col-span-6">
        <div className="flex flex-col cxs:flex-row  shadow-allside rounded-[18px] px-4 py-8 gap-4  overflow-hidden">
          <div className="text-theme text-[40px]">
            <MaterialSymbolsShieldQuestionOutline />
          </div>
          <div>
            <h4 className="text-theme text-[20px] font-bold pb-2">
             Chat
            </h4>
            <p className="text-sub-theme text-[16px] leading-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's .
            </p>
          <div className="w-full flex justify-end mr-4">
            <button type="button" className="bg-theme-orange mt-3 text-white text-[12px] py-2 px-8 rounded-[8px]">Chat</button>
          </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default page;
