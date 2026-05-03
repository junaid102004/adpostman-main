import { Ad } from "@/interfaces/common.interface";
import Link from "next/link";
import moment from "moment";
import React from "react";
import Image from "next/image";

import MaterialSymbolsAddRounded from "@/icons/MaterialSymbolsAddRounded";
import { MaterialSymbolsLocationOnOutline,MaterialSymbolsFavoriteOutline } from "@/icons/MaterialSymbolsCalendarToday";
const FeatureBusinessCard = () => {
  return (
    <div className="bg-white shadow-combined mx-auto w-full flex flex-col justify-between rounded-xl overflow-hidden p-4">
    <div className="flex justify-center mt-5 items-center p-2">
      <div className="w-[150px] h-[150px]">
        <Image
          className="w-full h-full object-cover"
          width={150}
          height={150}
          src="/images/health_1.png"
          alt="Business"
        />
      </div>
    </div>
    <div className="p-2 text-center">
      <h4 className="font-bold  text-[18px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
        A.R Refrigeration
      </h4>
    </div>
    <div className="flex flex-row items-center justify-center p-2">
      <div className="font-normal text-[15px]  text-theme bg-[#F2F4F8] h-[18px] py-0.5 px-2 text-center rounded mb-5">
        Passport & Visa services
      </div>
    </div>
    <div className="flex justify-center items-center mb-1 px-2 gap-2">
      <div className="w-[24px] h-[24px]">
        <MaterialSymbolsLocationOnOutline color="#FF8267" />
      </div>
      <p className="text-[12px] whitespace-nowrap font-lexend font-normal text-theme ">
        Haridwar City, Uttarakhand, India
      </p>
    </div>
    <div className="flex items-center justify-center gap-2">
      <div className="w-[31px] h-[31px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
        <MaterialSymbolsFavoriteOutline color={'#3A4E5F80'} size={14} />
      </div>
      <div className="text-[14px] text-theme font-lexend">
        25 views
      </div>
    </div>
  </div>
  );
};
    
export default FeatureBusinessCard;
