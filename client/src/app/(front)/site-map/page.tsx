"use client";

import React from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import SiteMap from "./SiteMap";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import { pageAPI } from "@/constant/common";

interface MenuItem {
  label: string;
  children?: MenuItem[];
}

const menuData: MenuItem[] = [
  { label: "Home" },
  { label: "About us" },
  { label: "Contact us" },
  { label: "Privacy Policy" },
  { label: "Terms of Services" },
  { label: "Login" },
  {
    label: "Ads",
    children: [{ label: "Home" }, { label: "Home" }, { label: "Home" }],
  },
  {
    label: "Categories",
    children: [
      { label: "Home" },
      { label: "Home", children: [{ label: "Home" }, { label: "Home" }] },
    ],
  },
  {
    label: "Locations",
    children: [
      { label: "Home" },
      { label: "Home" },
      { label: "Home", children: [{ label: "Home" }, { label: "Home" }] },
      { label: "Home" },
    ],
  },
  { label: "Blog", children: [{ label: "Home" }] },
  { label: "Business", children: [{ label: "Home" }, { label: "Home" }] },
];

const page = () => {
  return (
    <div>
             <CommonBanner pageAPI={pageAPI.sitemap1} />

      <div className="section-gap custom-container mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-4">
            Site <span className="text-theme-orange">Map</span>
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>

        <div className="section-gap flex justify-center items-center">
          <div className="w-full">
     <SiteMap />
          </div>
        </div>

        <div className="">
  <FeaturedBusinessCardSlider />
          {/* Advertise Your Business */}
          <div className="section-gap">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>
   {/* Featured Business */}
   <FeaturedAdsCardSlider/>
 
          {/* Free Course & what our users say */}
          <div className="">
            <CourseInfo />
            <ClientFeedback />
          </div>

          {/*  */}
          <NewsLetterSubscribe />
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default page;
