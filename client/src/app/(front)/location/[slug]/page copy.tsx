"use client";

import React, { useState } from "react";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useParams } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import GreyButton from "@/components/common/GreyButton";
import OrangeButton from "@/components/common/OrangeButton";
import useHover from "@/components/common/HoverEffect";
import AdsTab from "@/components/common/AdsTab";
import BusinessTab from "@/components/common/BusinessTab";
import {
  ArrowLeftButton,
  ArrowRightButton,
} from "@/components/common/ArrowLeftButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import {
  MaterialSymbolsFilterAltOutline,
  MaterialSymbolsGridViewOutlineRounded,
  IcBaselineTableRows,
  MdiArrowLeftThin,
  MdiArrowRightThin,
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
  MaterialSymbolsNestClockFarsightAnalogOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { RxDashboard } from "react-icons/rx";
import { pageAPI } from "@/constant/common";

SwiperCore.use([Navigation, Pagination]);

const page = () => {
  const { slug } = useParams();
  const [tabs, setTabs] = useState("ads");
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const icons = [
    { component: <MaterialSymbolsFilterAltOutline />, color: "#3A4E5F" },
    { component: <RxDashboard className="text-3xl text-theme-orange" /> },
    {
      component:
        <>
          <svg width="25" height="18" viewBox="0 0 25 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.06348 1.79944H23.1416M2.06348 8.82548H23.1416M2.06348 15.8515H23.1416" stroke="#3A4E5F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </>,
      color: "#3A4E5F"
    },
  ];

  return (
    <div>
  <CommonBanner pageAPI={pageAPI?.jodhpur1} />

      <div className="custom-container mx-auto px-3 xl:px-0">
        <div className="section-gap">
          <div className="grid grid-cols-2 rounded-[20px] overflow-hidden shadow-lg">
            <div className="col-span-2">
              <div className="flex justify-center w-100 h-[490px]">
                <img className="w-full object-cover object-right" src="/images/city.png" alt="" />
              </div>
            </div>
            <div className="px-6 py-5 col-span-2">
              <h3 className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-1">
                About Jodhpur
              </h3>
              <p className="text-start text-[16px] text-sub-theme mb-4">
                How this one is possible, in this blog we can discuss all things
                which will help in starting your own business without investing
                any money in property and even in other resources.
              </p>
              <p className="text-start text-[16px] text-sub-theme mb-4">
                For that first, you need to understand what eCommerce is and how
                to start your own eCommerce business from any location? is
                the in Jodhpur and helps people to start their own ecommerce
               platform.
              </p>
              <p className="text-start text-[16px] text-sub-theme mb-4">
                Ecommerce is the name niche that we prefer when we have products
                and want to sell them through an online platform which can be a
                Website or Mobile App. Buyers visit our eCommerce platform to
                purchase products according to their needs.
              </p>
            </div>
          </div>
        </div>

        <div className="section-gap">
          <div className="grid grid-cols-5 items-center gap-4">
            <div className="col-span-5 cmd:col-span-4">
              <div className="grid grid-cols-2" role="group">
                <button
                  onClick={() => setTabs("ads")}
                  type="button"
                  className={`px-2 sm:px-4 py-2.5 leading-tight text-base xs:text-[18px] sm:text-[20px] md:text-[22px] lg:text-[25px] xl:text-[28px] capitalize font-medium text-[#3A4E5F]   border border-gray-200 rounded-l-[10px] md:rounded-l-[15px]  ${tabs == "ads"
                    ? "bg-theme text-white"
                    : "bg-[#EBF0FA] text-theme"
                    } `}
                >
                  Ads From {slug}
                </button>
                <button
                  onClick={() => setTabs("business")}
                  type="button"
                  className={`px-2 sm:px-4 py-2.5 leading-tight text-base xs:text-[18px] sm:text-[20px] md:text-[22px] lg:text-[25px] xl:text-[28px] capitalize font-medium text-[#3A4E5F]   border border-gray-200 rounded-r-[10px] md:rounded-r-[15px]  ${tabs == "business"
                    ? "bg-theme text-white"
                    : "bg-[#EBF0FA] text-theme"
                    } `}
                >
                  Business From {slug}
                </button>
              </div>
            </div>
            <div className="col-span-3 cxs:col-span-2 cmd:col-span-1 flex flex-row justify-between gap-2 lg:gap-0 px-2">
              {icons.map((icon, index) => (
                <button
                  key={index}
                  className={`${tabs == "spa1"
                    ? "bg-theme text-theme-orange"
                    : "bg-[#f2f4f8] text-theme"
                    }  w-[52px] h-[52px]  text-[20px] flex items-center justify-center font-medium rounded-[7px] `}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(-1)}
                >
                  {React.cloneElement(icon.component, {
                    color: hoveredIndex === index ? "#FF6347" : icon.color,
                  })}
                </button>
              ))}
            </div>
          </div>
        </div>
{/* <div className="section-gap">
    {tabs == "ads" && <AdsTab />}
</div> */}
{/*       
<div className="section-gap">
   {tabs == "business" && <BusinessTab />}
</div>
        */}

        {/* Suggested Locations */}
        <div className="section-gap relative">
          <div className="mb-6 flex items-center flex-row justify-between relative">
            <div className="text-start text-[30px] font-figtree font-extrabold  text-theme">
              Suggested Locations
            </div>
            <div className="flex gap-2 ">
              <div className="custom-prev-suggested ">
                <ArrowLeftButton />
              </div>
              <div className="custom-next-suggested ">
                <ArrowRightButton />
              </div>
            </div>
          </div>
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={20}
              navigation={{
                prevEl: ".custom-prev-suggested",
                nextEl: ".custom-next-suggested",
              }}
              loop={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2, // Show 2 items per slide
                },
                768: {
                  slidesPerView: 3, // Show 2 items per slide
                },
                1024: {
                  slidesPerView: 4, // Show 3 items per slide
                },
              }}
            >
              {Array.from({ length: 10 }).map((_, index) => (
                <SwiperSlide className="flex justify-center">
                  <div className="bg-white h-[275px] rounded-[10px] overflow-hidden relative">
                    <div className="w-full h-full">
                      <img
                        className="w-full h-full object-cover"
                        src="/images/city_1.png"
                        alt="Crispy Rice Salad with Cucumbers and Herbs"
                      />
                    </div>
                    <div className="flex absolute bottom-0 left-0 z-1 justify-center items-center w-full h-[110px] bg-gradient-to-b from-gray-50/0 to-gray-950/100">
                      <p className="text-white font-figtree font-bold text-[24px]">
                        Udaipur
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="text-center">
            <GreyButton text="View All Locations" />
          </div>
        </div>

        <div className="">
          {/* Advertise Your Business */}
          <div className=" sm:px-5">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>

          {/* Free Course & what our users say */}
          <>
            <CourseInfo />
            <ClientFeedback />
          </>

          {/*  */}
          <NewsLetterSubscribe />
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default page;
