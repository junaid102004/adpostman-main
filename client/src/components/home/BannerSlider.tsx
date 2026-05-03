"use client";

import React from "react";
import AxiosHelper from "@/helper/AxiosHelper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";
import Image from "next/image";

interface Banner {
  short_description: string;
  title: string;
  button1?: {
    text: string;
    url: string;
  };
  button2?: {
    text: string;
    url: string;
  };
  image?: string;
}

interface ApiResponse {
  status: boolean;
  message: string;
}

const BannerSlider = () => {
  const { data: bannerData, loading: bannerLoading, error: bannerError, isActive } = useFetchApiData<any>({pageAPI:pageAPI?.home1, type:'banner'});

  if (!isActive) {
    return null;
  }

  if (bannerLoading) {
    return <SkeletonLoader />;
  }

  if (bannerError) {
    return <ErrorDisplay message={bannerError} />;
  }
console.log("bannerData",bannerData);
  return (
    <section className="bg-[#EFEFF1] px-4 lg:px-3 3xl:px-1 pt-8 pb-8 xl:pt-2 xl:pb-1">
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        modules={[Autoplay, Pagination]}
        className="w-full"
      >
        {bannerData?.map((banner: any, index: any) => (
          <SwiperSlide key={index}>
            <BannerContent banner={banner} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

const BannerContent: React.FC<{ banner: Banner }> = ({ banner }) => (
  <div className="custom-container flex flex-col lg:flex-row lg:justify-between mx-auto px-3 xl:px-0">
    <div className="flex flex-col justify-center text-center lg:text-left lg:max-w-full px-4 lg:px-0 relative lg:bottom-9">
      <h1 className="mx-auto lg:mx-0 max-w-[600px] text-3xl xs:text-4xl sm:text-5xl lg:text-[66px] xl:text-[76.65px] font-figtree font-extrabold italic text-theme mb-6">
        {banner.title?.split(" ").map((word, index, arr) => (
          <span
            key={index}
            style={{ color: index === arr.length - 1 ? "#FF8267" : "inherit" }}
          >
            {word} {" "}
          </span>
        ))}
      </h1>
      <p className="mx-auto lg:mx-0 w-full lg:w-[597px] md:px-8 lg:px-0 text-base xs:text-base sm:text-xl lg:text-[21.96px] font-lexend text-[#7E8A95] mb-8">
        {banner.short_description}
      </p>
      <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
        {banner?.button1?.text?.trim() && (
          <Link
            href={banner.button1.url}
            className="bg-transparent capitalize border border-[#FF8267] px-4 py-2 rounded-md text-[19.84px] text-theme font-medium hover:bg-[#FF8267] hover:text-white"
          >
            {banner.button1.text}
          </Link>
        )}
        {banner?.button2?.text?.trim() && (
          <Link href={banner.button2.url}>
            <div className="w-full sm:w-[208.65px] h-[48.01px] flex items-center bg-theme rounded-[8.62px]">
              <span className="flex items-center ml-4 text-center rounded-[8.62px] w-full h-full text-[20.12px] capitalize text-theme-orange overflow-hidden relative">
                {banner.button2.text} {" "}
                <div className="flex items-center pl-3.5 bg-[#4F6679] w-[55px] h-[65px] absolute -right-[3px] -top-[5px] rotate-[375deg] text-[20.12px]">
                  +
                </div>
              </span>
            </div>
          </Link>
        )}
      </div>
    </div>
    <div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0 px-4 lg:px-0">
      <img
        src={banner?.image}
        alt="Hero Section"
        width={500}
        height={500}
        className="w-full xs:max-w-sm lg:max-w-md xl:max-w-xl object-contain px-2"
      />
    </div>
  </div>
);

const SkeletonLoader = () => (
  <div className="bg-[#EFEFF1] w-full py-10 md:py-20">
    <div className="custom-container p-10 flex flex-col lg:flex-row lg:justify-between mx-auto px-3 xl:px-0 animate-pulse">
      <div className="flex flex-col justify-center text-center lg:text-left lg:max-w-full px-4 lg:px-0 relative lg:bottom-9">
        <div className="mx-auto lg:mx-0 max-w-[600px] h-24 bg-gray-200 mb-6"></div>
        <div className="mx-auto lg:mx-0 w-full lg:w-[597px] h-16 bg-gray-200 mb-8"></div>
        <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="w-full sm:w-40 h-12 bg-gray-200"></div>
          <div className="w-full sm:w-40 h-12 bg-gray-200"></div>
        </div>
      </div>
      <div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0 px-4 lg:px-0">
        <div className="w-full xs:max-w-sm lg:max-w-md xl:max-w-xl h-64 bg-gray-200"></div>
      </div>
    </div>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="custom-container mx-auto px-3 xl:px-0 pb-3 text-center">
    <p className="text-gray-400">{message}</p>
  </div>
);

export default BannerSlider;
