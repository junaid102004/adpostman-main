"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import { useRouter } from "next/navigation";
import SubHeading from "./SubHeading";
import FeatureAdCard from "../common/FeatureAdCard";
import { Ad, Category } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import LoadingPlaceholder from "../common/LoadingPlaceholder";
import "swiper/css/pagination";
import "swiper/css/navigation";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";
import { useAppSelector } from "@/lib/hooks";

const LatestAds = () => {
  const { user } = useAppSelector((store) => store?.user);
  const [featureAds, setFeatureAds] = useState<Ad[]>([]);
  const [categoryId, setCategoryId] = useState<any>("");
  const [loading, setLoading] = useState(true);
  const [tabs, setTabs] = useState(0);
  let url =`advertisement-datatable/${categoryId}`
 
  const {
    data: adsData,
    loading: adsLoading,
    error: adsError,
  } = useFetchApiData<any>({
    url: url,
    params: {
      userId: user?._id,
      orderBy: "createdAt",
      orderDirection: "-1", 
      limit: 12,
      pageNo: 1,
    },
  });
  
  const {
    data: categoryData,
    loading: categoryLoading,
    error: categoryError,
  } = useFetchApiData<any>({ url: "category" });

  return (
    <div className="section-gap custom-container flex flex-col items-center justify-center px-2 xl:px-0">
      <div className="heading-gap-bottom flex flex-col items-center justify-center">
        <div className="mb-4">
          <SubHeading
            text={"How it works"}
            backgroundColor={"#f2f4f8"}
            textColor={"#93979a"}
          />
        </div>
        <h3 className="text-center text-4xl sm:text-5xl lg:text-[44.81px] font-figtree font-extrabold text-theme">
          Latest <span className="text-theme-orange">Ads</span>
        </h3>
        <p className="subHeading-gap-top font-medium text-[20px] text-theme text-center px-2 md:px-0">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. 
        </p>
      </div>

      <div className="w-full">
        <div className="w-full flex justify-between gap-4">
          <div className="flex flex-wrap sm:flex-nowrap gap-2 lg:gap-[18px] items-center scrollbar-thin overflow-x-auto whitespace-nowrap mr-5 sm:mr-0">
            <Swiper
              slidesPerView="auto"
              spaceBetween={18} // Customize the gap between slides
              freeMode={true}
              modules={[FreeMode]}
              className="mr-5 sm:mr-0"
            >
              {/* All Button */}
              <SwiperSlide className="!w-auto">
                <button
                  onClick={() => {
                    setTabs(0); setCategoryId("");
                  }}
                  className={`${
                    tabs === 0
                      ? "bg-theme text-theme-orange"
                      : "bg-[#f2f4f8] text-theme"
                  } min-w-[50px] md:min-w-[86px] text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-2 md:px-5 py-[8px]`}
                >
                  All
                </button>
              </SwiperSlide>

              {/* Category Buttons */}
              {categoryData &&
                categoryData?.map((tab: any, index: number) => (
                  <SwiperSlide key={index} className="!w-auto">
                    <button
                      onClick={() => {
                        setTabs(tab?.id);
                        setCategoryId(tab?._id);
                      }}
                      className={`${
                        tabs === tab?.id
                          ? "bg-theme text-theme-orange"
                          : "bg-[#f2f4f8] text-theme"
                      } min-w-[150px] text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-2 md:px-5 py-[8px]`}
                    >
                      {tab?.name}
                    </button>
                  </SwiperSlide>
                ))}
            </Swiper>
          </div>

          <Link href="/ads">
            <div className="w-[110px] cxs:w-[150px] h-[40px] md:h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px] ">
              <span className="flex items-center ml-2 cxs:ml-5 text-center rounded-[4.78px]  w-full h-full text-[12px] cxs:text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                View all
                <div className="flex items-center justify-center  bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-2 md:-top-[5px] rotate-[375deg] text-[11.50px]">
                  <b className="relative right-0.5 -rotate-12">
                    <svg
                      width="12"
                      height="10"
                      viewBox="0 0 12 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </b>
                </div>
              </span>
            </div>
          </Link>
        </div>
            
        {/* CONTENT */}
        <div className="w-full grid grid-cols-1 cxs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[15.57px] gap-y-[28.95px] mt-16 mb-16">
          {adsLoading ? (
            <>
              <LoadingPlaceholder />
              <LoadingPlaceholder />
              <LoadingPlaceholder />
              <LoadingPlaceholder />
            </>
          ) : adsError ? (
            <div
              className="text-center my-10 text-gray-400"
              aria-live="assertive"
              role="alert"
            >
              {adsError}
            </div>
          ) : adsData?.record?.length > 0 ? (
            
              <FeatureAdCard  multipleAd={true} adsList={adsData?.record}/>
          
          ) : (
            <div className="flex flex-col items-center justify-center mt-10 text-center col-span-4">
              <h2 className="text-2xl font-semibold text-theme">
                No ads available for this category
              </h2>
              <p className="mt-2 text-sub-theme">
                Check back later or explore other categories!
              </p>
            </div>
          )}
        </div>
      </div>
      <div>
        <Link href="/post-your-ad">
          <div className="w-[241px] h-[50.01px] flex items-center bg-theme rounded-[8.62px] ">
            <span className="flex items-center ml-3.5 text-center rounded-[8.62px]  w-full h-full text-[13px] sm:text-[14.45px] text-theme-orange overflow-hidden font-medium relative">
              Post your free Ads Now{" "}
              <div className="flex items-center pl-3.5 bg-[#4F6679] w-[55px] h-[65px] absolute -right-[3px] -top-[5px] rotate-[375deg] text-[24.12px]">
                <b className="font-medium -rotate-12">+</b>
              </div>
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default LatestAds;
