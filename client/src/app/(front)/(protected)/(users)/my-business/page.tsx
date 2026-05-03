"use client";

import React, { useEffect, useState } from "react";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import {
  Fa6BrandsFacebookF,
  MdiEmailOutline,
  Fa6BrandsYoutube,
  Fa6BrandsLinkedinIn,
  Fa6BrandsInstagram,
  Fa6BrandsXTwitter,
  MaterialSymbolsKidStar,
  MaterialSymbolsPhoneInTalk,
  MaterialSymbolsMailSharp,
  MaterialSymbolsLocationOn,
} from "@/icons/MaterialSymbolsCalendarToday";
import { FaGlobe } from "react-icons/fa";
import { RootState } from "@/lib/store";
import { useSelector } from "react-redux";
import useFetchApiData from "@/hooks/useFetchApiData";
import moment from "moment";

const icons = [
  { component: <Fa6BrandsFacebookF size={18} />, color: "#3A4E5F" },
  { component: <Fa6BrandsYoutube size={18} />, color: "#3A4E5F" },
  { component: <Fa6BrandsLinkedinIn size={18} />, color: "#3A4E5F" },
  { component: <Fa6BrandsXTwitter size={18} />, color: "#3A4E5F" },
  { component: <Fa6BrandsInstagram size={18} />, color: "#3A4E5F" },
];
const page = () => {
  const user = useSelector((state: RootState) => state.user.user);
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const {
    data: businessData,
    loading: businessLoading,
    error: businessError,
  } = useFetchApiData<any>({
    url: `business-datatable/${user?._id}`,
  });

  const icons = [
    {
      name: "facebook",
      component: <Fa6BrandsFacebookF size={15} />,
      color: "#3A4E5F",
    },
    {
      name: "linkedin",
      component: <Fa6BrandsLinkedinIn size={15} />,
      color: "#3A4E5F",
    },
    {
      name: "instagram",
      component: <Fa6BrandsInstagram size={15} />,
      color: "#3A4E5F",
    },
    {
      name: "youtube",
      component: <Fa6BrandsYoutube size={15} />,
      color: "#3A4E5F",
    },
    { name: "x", component: <Fa6BrandsXTwitter size={15} />, color: "#3A4E5F" },
    {
      name: "email",
      component: <MdiEmailOutline size={15} />,
      color: "#3A4E5F",
    },
  ];

  return (
    <div>
      {businessData?.record?.map((business: any, index: number) => {
        return (
          <div key={index} className="grid grid-cols-12 mt-12 gap-4">
            <div className="col-span-12 bg-white py-[40px] px-[16px] md:px-[36px] rounded-[14px] shadow-allside overflow-hidden">
              <div className="grid grid-cols-4 gap-x-0 sm:gap-x-5">
                <div className="col-span-4">
                  <div className="flex justify-between items-start text-sm text-gray-500">
                    <span className="text-theme font-semibold font-figtree text-[14px]">
                      Business ID: {business?.uniqueId}
                    </span>
                    <div className="flex flex-col gap-2 items-end justify-end">
                      <span className="text-theme font-semibold font-figtree text-[16px]">
                        Member Since:{" "}
                        {business?.createdAt
                          ? moment(business.createdAt).fromNow(true) // e.g., "3 years"
                          : "N/A"}
                      </span>

                      <div className="flex items-center gap-3 mt-1.5">
                        <div className="w-[24px] h-[24px] bg-[#F2F4F8] rounded flex items-center justify-center">
                          <MaterialSymbolsVisibilityOutline size={16} />
                        </div>
                        <span className="text-theme font-semibold font-figtree text-[16px]">
                          {business?.views} Views
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-5 flex flex-col md:flex-row grid-cols-5">
                  <div className="col-span-2 ">
                    <div className="w-[232px] h-[244px] flex justify-center items-center border border-[#D9D9D9] rounded-lg overflow-hidden">
                      <img
                        className="w-[182px] h-[182px] object-cover"
                        src={business?.logo}
                        alt={business?.business_name}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 pt-4 md:pl-[40px] xl:pl-[90px] flex flex-wrap justify-between">
                    <div className="">
                      {business?.is_feature != 0 && (
                        <span className="text-white bg-[#4F91F5] px-3 py-1 rounded-sm text-[12px] mb-2">
                          Featured
                        </span>
                      )}
                      <h3 className="mt-[14px] font-bold text-[#3A4E5F] text-[30px]">
                        {business?.business_name}
                      </h3>
                      <div className="flex gap-1 mt-2.5 items-center">
                        <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                        <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                        <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                        <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                        <MaterialSymbolsKidStar size={16} />
                        <p className="text-[#6F6D6D] text-[13px] ml-1.5">4.1</p>
                      </div>
                      <div className="mt-7">
                        <span className="text-[#7E7E7E] text-[17px] border px-2 py-1 rounded">
                          {business?.category_id?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-4 flex items-center md:block mt-[25px] md:mt-0">
                  <div className="w-full md:w-auto flex flex-row flex-wrap gap-8 justify-between items-center md:px-4">
                    <div className="flex flex-row flex-wrap justify-center items-center gap-3 md:mt-[24px]">
                      {business?.website ? (
                        <>
                          <FaGlobe color="#3A4E5F" size={24} />
                          <span className="pl-1 text-[#7C7979] text-[15px] font-normal">
                            {business?.website}
                          </span>
                        </>
                      ) : null}
                    </div>
                    <div className="flex flex-row flex-wrap justify-center items-center gap-3">
                      <div className="flex items-center justify-center flex-wrap gap-6 ">
                        {icons
                          ?.filter(
                            (icon) =>
                              icon.component.type !== MdiEmailOutline && // Exclude MdiEmailOutline
                            business?.social_profile?.[icon.name] // Only include available profiles
                          )
                          ?.map((icon, index) => {
                            let profileUrl =
                            business?.social_profile?.[icon.name];

                            // Ensure proper URL format based on platform
                            const socialBaseUrls: { [key: string]: string } = {
                              facebook: "https://www.facebook.com/",
                              twitter: "https://twitter.com/",
                              instagram: "https://www.instagram.com/",
                              linkedin: "https://www.linkedin.com/in/",
                            };

                            // Get the base URL for the specific platform
                            if (profileUrl && !profileUrl.startsWith("http")) {
                              profileUrl =
                                socialBaseUrls[icon.name] + profileUrl;
                            }

                            return (
                              <a
                                key={index}
                                href={profileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center border border-[#E6E6E6] hover:border-orange-400 rounded-full w-[34px] h-[34px]"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(-1)}
                              >
                                {React.cloneElement(icon.component, {
                                  color:
                                    hoveredIndex === index
                                      ? "#FF6347"
                                      : icon.color,
                                })}
                              </a>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-4 mt-9">
                  <div className="flex flex-row flex-wrap gap-10 justify-between items-center bg-[#f2f4f8] rounded-xl py-[22px] px-[14px] cxs:px-[20px] md:px-[36px]">
                    <div className="flex justify-center items-center gap-3 xs:gap-5">
                      <MaterialSymbolsPhoneInTalk color="#3A4E5F" size={25} />
                      <span className="text-[#7C7979] text-[14px] xs:text-[16px] sm:text-[18px] ">
                       {business?.phone}
                      </span>
                    </div>
                    <div className="flex justify-center items-center gap-3 xs:gap-5">
                      <MaterialSymbolsMailSharp color="#3A4E5F" size={25} />
                      <span className="text-[#7C7979] text-[14px] xs:text-[16px] sm:text-[18px]">
                      {business?.email}
                      </span>
                    </div>
                    <div className="flex justify-center items-center gap-3 xs:gap-5">
                      <MaterialSymbolsLocationOn color="#3A4E5F" size={25} />
                      <span className="text-[#7C7979] text-[14px] xs:text-[16px] sm:text-[18px]">
                      {`${business?.city?.name || "Location not specified"}${
                    business?.state?.name
                      ? `, ${business?.state.name}`
                      : ""
                  }${
                    business?.country?.name
                      ? `, ${business?.country.name}`
                      : ""
                  }`}{" "}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-7 col-span-12 flex flex-row flex-wrap gap-14 justify-center items-center">
              <button
                type="button"
                className="bg-theme border border-theme text-white text-[16px] py-1.5 px-12 font-normal tracking-wide rounded-[9px]"
              >
                Edit
              </button>
              <button
                type="button"
                className="border border-theme-orange text-theme-orange text-[16px] py-1.5 px-12 font-normal tracking-wide rounded-[9px]"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default page;
