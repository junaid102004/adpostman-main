"use client";

import React, { useEffect, useState } from "react";
import DropdownButton from "@/components/user/DropdownButton";
import ChartSection from "@/components/user/ChartSection";
import { PiWarningCircleBold } from "react-icons/pi";
import CustomSelect from '@/components/inputFields/CustomSelect'
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import useFetchApiData from "@/hooks/useFetchApiData";

interface Transaction {
  id: number;
  order: string;
  transactionId: string;
  date: string;
  time: string;
  price: string;
  status: "Completed" | "Pending";
}

const transactions: Transaction[] = [
  {
    id: 1,
    order: "1 Top Ad For 30 Days",
    transactionId: "#1555555",
    date: "16 July, 2024",
    time: "18:30 pm",
    price: "₹499",
    status: "Completed",
  },
  {
    id: 2,
    order: "1 Top Ad For 30 Days",
    transactionId: "#1555555",
    date: "16 July, 2024",
    time: "18:30 pm",
    price: "₹499",
    status: "Pending",
  },
  {
    id: 3,
    order: "1 Top Ad For 30 Days",
    transactionId: "#1555555",
    date: "16 July, 2024",
    time: "18:30 pm",
    price: "₹499",
    status: "Completed",
  },
];

const page = () => {
  const {
    data: adsCount,
    loading: adsCountLoading,
    error: adsCountError,
  } = useFetchApiData<any>({ url: `get-advertisement-count` })

  const {
    data: recentTransectionData,
    loading: recentTransectionLoading,
    error: recentTransectionError,
  } = useFetchApiData<any>({ url: `recent-transaction` })

  const [adType, setAdType] = useState(1);

  return (
    <>
      <div className="grid grid-cols-12 mt-12 px-0">
        {/* WelCome Slide */}
        <div className="col-span-12">
          <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4">
            <div className="col-span-12 xl:col-span-9 bg-[#614BB7] rounded-[10px] shadow-allside pl-7 pr-0 py-4">
              <div className="flex flex-col-reverse justify-start sm:justify-normal sm:grid sm:grid-cols-12">
                <div className="col-span-12 sm:col-span-8 flex flex-col justify-start">
                  <div>
                    <p className="text-[25px] sm:text-[31px] font-medium text-white font-lexend pt-2 mb-2">
                      Welcome to Adpostman
                    </p>
                    <p className="text-[15px] sm:text-[17px] text-white font-lexend -mt-1 mb-2">
                      You Can Post 1 Free ad Every Month on Adpostman
                    </p>
                  </div>
                  <div className="flex justify-start items-center mt-4">
                    <div className="p-3 text-[13px] font-medium bg-white text-[#614BB7] font-lexend rounded-[10px]">
                      Post your ad now
                    </div>
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-4 h-[177px] flex items-center justify-center p-2">
                  <img
                    src="/images/dash_banner.png"
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="col-span-12 xl:col-span-3 bg-[#1f9aa2] rounded-[10px] shadow-allside pl-6 py-4 mt-4 xl:mt-0">
              <div className="flex flex-col items-start justify-start">
                <div className="md:mt-3">
                  <p className="text-[18px] font-medium text-white font-lexend">
                    Upgrade To Pro
                  </p>
                </div>
                <div className="mt-4">
                  <p className="text-[14px] font-medium text-white font-lexend">
                    <span className="text-[24px] font-figtree">$4.20</span>/ <span className="font-light"> Month </span>
                  </p>
                  <p className="text-[13px] font-normal text-white font-lexend">
                    $50 Billed Annually
                  </p>
                </div>
                <div className="flex justify-start items-center mt-5">
                  <div className="bg-[#cdf463] text-theme px-3 py-2 font-medium rounded-[10px] text-[14px]">
                    Upgrade Now
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End WelCome Slide */}

        {/* My Ads */}
        <div className="col-span-12 mt-12">
          <div className="flex flex-row justify-between items-center">
            <p className="text-[18px] text-theme font-medium font-lexend">My Ads</p>
            <p className="text-[14px] font-medium font-lexend text-theme-orange underline">
              View All
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            <div className="col-span-1">
              <div className="rounded-[10px] shadow-allside bg-[#FFEEF0] pl-3 pr-2 py-4 flex flex-row gap-3 items-center justify-center">
                <div className="flex items-center justify-end">
                  <img src="/images/dash_logo.png" alt="" />
                </div>
                <div>
                  <p className="text-[28px] font-medium text-[#FA6989] leading-7">
                    {adsCountLoading || adsCountError ? '-' : adsCount?.totalAds}
                  </p>
                  <p className="text-[12px] font-medium text-theme text-nowrap">Total Ads</p>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="rounded-[10px] shadow-allside bg-[#F6F3FE] pl-3 pr-2 py-4 flex flex-row gap-3 items-center justify-center">
                <div className="flex items-center justify-end">
                  <img src="/images/dash_logo_2.png" alt="" />
                </div>
                <div>
                  <p className="text-[28px] font-medium text-[#614BB7] leading-7">
                    {adsCountLoading || adsCountError ? '-' : adsCount?.liveAds}
                  </p>
                  <p className="text-[12px] font-medium text-theme text-nowrap">Live Ads</p>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="rounded-[10px] shadow-allside bg-[#E2F6EA] pl-3 pr-2 py-4 flex flex-row gap-3 items-center justify-center">
                <div className="flex items-center justify-end">
                  <img src="/images/dash_logo_3.png" alt="" />
                </div>
                <div>
                  <p className="text-[28px] font-medium text-[#348C52] leading-7">
                    10
                  </p>
                  <p className="text-[12px] font-medium text-theme text-nowrap">
                    Pending Ads
                  </p>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="rounded-[10px] shadow-allside bg-[#FFF0E8] pl-3 pr-2 py-4 flex flex-row gap-3 items-center justify-center">
                <div className="flex items-center justify-end">
                  <img src="/images/dash_logo_4.png" alt="" />
                </div>
                <div>
                  <p className="text-[28px] font-medium text-[#FB5233] leading-7">
                    10
                  </p>
                  <p className="text-[12px] font-medium text-theme text-nowrap">
                    Expired Ads
                  </p>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="rounded-[10px] shadow-allside bg-[#EEF3FF] pl-3 pr-2 py-4 flex flex-row gap-3 items-center justify-center">
                <div className="flex items-center justify-end">
                  <img src="/images/dash_logo_5.png" alt="" />
                </div>
                <div>
                  <p className="text-[28px] font-medium text-[#2451C6] leading-7">
                    10
                  </p>
                  <p className="text-[12px] font-medium text-theme text-nowrap">Draft Ads</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End My Ads */}

        {/* Ads Performance */}
        <div className="col-span-12 mt-14">
          <div className="flex flex-col xl:flex-row gap-6 w-full">
            {/* Main Section */}
            <div className="w-full xl:w-3/4 bg-[#F2F4F8] rounded-[10px] shadow-allside ">
              <div className="flex flex-col sm:flex-row justify-between items-center border-b border-gray-200 pb-4 pl-4 sm:pl-10 pr-4 sm:pr-20 py-3">
                <div className="flex gap-3 flex-row justify-start items-end font-lexend mb-2 sm:mb-0">
                  <span>
                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.60871 1.72525V14.0208H15.9972C16.2053 14.0208 16.4049 14.1035 16.5521 14.2507C16.6993 14.3979 16.782 14.5975 16.782 14.8057C16.782 15.0138 16.6993 15.2134 16.5521 15.3606C16.4049 15.5078 16.2053 15.5905 15.9972 15.5905H0.823888C0.615739 15.5905 0.416116 15.5078 0.268932 15.3606C0.121749 15.2134 0.0390625 15.0138 0.0390625 14.8057L0.0390625 1.72525C0.0390625 1.51711 0.121749 1.31748 0.268932 1.1703C0.416116 1.02312 0.615739 0.94043 0.823888 0.94043C1.03204 0.94043 1.23166 1.02312 1.37884 1.1703C1.52603 1.31748 1.60871 1.51711 1.60871 1.72525ZM16.5518 4.37273L11.058 9.86651C10.9109 10.0135 10.7114 10.096 10.5034 10.096C10.2954 10.096 10.0959 10.0135 9.94879 9.86651L7.3641 7.28182L4.5178 10.1281C4.36905 10.2669 4.17222 10.3425 3.9688 10.339C3.76538 10.3355 3.57128 10.2531 3.42741 10.1093C3.28356 9.96542 3.20119 9.77131 3.19768 9.56789C3.19416 9.36448 3.26978 9.16764 3.40858 9.0189L6.80949 5.61799C6.95664 5.47102 7.15612 5.38846 7.3641 5.38846C7.57208 5.38846 7.77155 5.47102 7.91871 5.61799L10.5034 8.20268L15.4426 3.26351C15.5913 3.12471 15.7881 3.0491 15.9916 3.05261C16.195 3.05612 16.3891 3.13849 16.5329 3.28235C16.6768 3.42621 16.7592 3.62032 16.7627 3.82373C16.7662 4.02715 16.6906 4.22399 16.5518 4.37273Z" fill="#3A4E5F" />
                    </svg>
                  </span>
                  <span className="text-[15px] font-bold text-theme leading-[1]">
                    Ads Performance
                  </span>
                </div>
                <div className="flex flex-row justify-end items-center gap-2">
                  <div className="w-[120px]">
                    <CustomSelect
                      options={[
                        { value: 'All Ads', label: 'All Ads' },
                        { value: 'Live Ads', label: 'Live Ads' },
                        { value: 'Pending Ads', label: 'Pending Ads' },
                        { value: 'Expired Ads', label: 'Expired Ads' },
                        { value: 'Draft Ads', label: 'Draft Ads' }
                      ]}
                      placeholder="All Ads"
                      parentClass="border rounded-lg text-theme pl-3 py-1"
                      backgroundColor="bg-transparent"
                    />
                  </div>
                  <div className="w-[150px]">
                    <CustomSelect
                      options={[
                        { value: 'All Ads', label: 'All Ads' },
                        { value: 'Live Ads', label: 'Live Ads' },
                        { value: 'Pending Ads', label: 'Pending Ads' },
                        { value: 'Expired Ads', label: 'Expired Ads' },
                        { value: 'Draft Ads', label: 'Draft Ads' }
                      ]}
                      placeholder="Last 7 days"
                      parentClass="border rounded-lg text-theme pl-3 py-1"
                      backgroundColor="bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 py-8 px-4 lg:px-10">
                <div className="col-span-12 lg:col-span-5 flex flex-col">
                  <div className="flex flex-row justify-between items-center py-5 pl-6 pr-6 xl:pr-10 2xl:pr-14 bg-white text-sub-theme rounded-[8px] shadow-allsideThick">
                    <span className="flex items-center gap-1">Impressions <span style={{ rotate: '180deg !important' }}><PiWarningCircleBold className="text-[16px] text-[#FF8267] font-extrabold " /> </span></span>
                    <span className="text-[#676767]">2000</span>
                  </div>
                  <div className="flex flex-row justify-between items-center mt-[30px] py-5 pl-6 pr-6 xl:pr-10 2xl:pr-14 bg-white text-sub-theme rounded-[8px] shadow-allsideThick">
                    <span className="flex items-center gap-1">Views <span style={{ rotate: '180deg !important' }}><PiWarningCircleBold className="text-[16px] text-[#FF8267] font-extrabold " /> </span></span>
                    <span className="text-[#676767]">100</span>
                  </div>
                  <div className="flex flex-row justify-between items-center mt-[30px] py-5 pl-6 pr-6 xl:pr-10 2xl:pr-14 bg-white text-sub-theme rounded-[8px] shadow-allsideThick">
                    <span className="flex items-center gap-1">Leads <span style={{ rotate: '180deg !important' }}><PiWarningCircleBold className="text-[16px] text-[#FF8267] font-extrabold " /> </span></span>
                    <span className="text-[#676767]">20</span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-7 lg:pl-[55px] lg:pr-[30px] w-full flex items-center justify-center mt-8 lg:mt-0">
                  <ChartSection />
                </div>
              </div>
            </div>
            {/* Main Section */}

            {/* Sub Section */}
            <div className="w-full xl:w-1/4 bg-white rounded-[10px] shadow-allside px-8 pb-5 xl:pb-0">
              <div className="flex flex-col items-center justify-center">
                <div className="mt-3">
                  <p className="text-[18px] font-medium text-theme font-lexend">
                    Available Ads
                  </p>
                </div>
                <div className="font-semibold grid grid-cols-2 mt-5 justify-center items-center border border-theme w-full rounded-[5px] overflow-hidden">
                  <button
                    type="button"
                    className={` col-span-1  p-2 text-center text-[12px] font-figtree  ${adType === 1
                      ? "bg-theme text-white"
                      : "text-theme hover:bg-theme hover:text-white"
                      }`}
                    onClick={() => setAdType(1)}
                  >
                    Free Ads
                  </button>
                  <button
                    type="button"
                    className={` col-span-1  p-2 text-center text-[12px] font-figtree ${adType === 2
                      ? "bg-theme text-white"
                      : "text-theme hover:bg-theme hover:text-white"
                      }`}
                    onClick={() => setAdType(2)}
                  >
                    Paid Ads
                  </button>
                </div>
                <div className="my-4">
                  <div className="font-medium text-theme font-lexend flex flex-col justify-center items-center mb-3">
                    <span className="text-[50px] mt-2 mb-2">01</span>
                    <span className="text-[12px]">
                      Expire on : 17 Aug, 2024 | 12:00 pm
                    </span>
                  </div>
                  <div className="text-[18px] font-bold leading-snug text-center text-theme font-lexend">
                    You Can Post 1 Free ad Every Month on Adpostman
                  </div>
                </div>
                <div className="flex justify-start items-center mt-2.5">
                  <button
                    type="button"
                    className="rounded-md bg-theme-orange px-3 py-3 text-[14px] text-white"
                  >
                    Post Your Ad Now
                  </button>
                </div>
              </div>
            </div>
            {/* Sub Section */}
          </div>
        </div>
        {/* End Ads Performance */}

        {/* Business Performance */}
        <div className="col-span-12 mt-14">
          <div className="flex flex-col xl:flex-row gap-6 w-full">
            {/* Main Section */}
            <div className="w-full xl:w-3/4 bg-[#F2F4F8] rounded-[10px] shadow-allside ">
              <div className="flex flex-col sm:flex-row justify-between items-center border-b border-gray-200 pb-4 pl-4 sm:pl-10 pr-4 sm:pr-20 py-3">
                <div className="flex gap-3 flex-row justify-start items-end font-lexend mb-2 sm:mb-0">
                  <span>
                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.60871 1.72525V14.0208H15.9972C16.2053 14.0208 16.4049 14.1035 16.5521 14.2507C16.6993 14.3979 16.782 14.5975 16.782 14.8057C16.782 15.0138 16.6993 15.2134 16.5521 15.3606C16.4049 15.5078 16.2053 15.5905 15.9972 15.5905H0.823888C0.615739 15.5905 0.416116 15.5078 0.268932 15.3606C0.121749 15.2134 0.0390625 15.0138 0.0390625 14.8057L0.0390625 1.72525C0.0390625 1.51711 0.121749 1.31748 0.268932 1.1703C0.416116 1.02312 0.615739 0.94043 0.823888 0.94043C1.03204 0.94043 1.23166 1.02312 1.37884 1.1703C1.52603 1.31748 1.60871 1.51711 1.60871 1.72525ZM16.5518 4.37273L11.058 9.86651C10.9109 10.0135 10.7114 10.096 10.5034 10.096C10.2954 10.096 10.0959 10.0135 9.94879 9.86651L7.3641 7.28182L4.5178 10.1281C4.36905 10.2669 4.17222 10.3425 3.9688 10.339C3.76538 10.3355 3.57128 10.2531 3.42741 10.1093C3.28356 9.96542 3.20119 9.77131 3.19768 9.56789C3.19416 9.36448 3.26978 9.16764 3.40858 9.0189L6.80949 5.61799C6.95664 5.47102 7.15612 5.38846 7.3641 5.38846C7.57208 5.38846 7.77155 5.47102 7.91871 5.61799L10.5034 8.20268L15.4426 3.26351C15.5913 3.12471 15.7881 3.0491 15.9916 3.05261C16.195 3.05612 16.3891 3.13849 16.5329 3.28235C16.6768 3.42621 16.7592 3.62032 16.7627 3.82373C16.7662 4.02715 16.6906 4.22399 16.5518 4.37273Z" fill="#3A4E5F" />
                    </svg>
                  </span>
                  <span className="text-[15px] font-bold text-theme leading-[1]">
                    Business Performance
                  </span>
                </div>
                <div className="flex flex-row justify-end items-center gap-2">
                  <div className="w-[120px]">
                    <CustomSelect
                      options={[
                        { value: 'All Ads', label: 'All Ads' },
                        { value: 'Live Ads', label: 'Live Ads' },
                        { value: 'Pending Ads', label: 'Pending Ads' },
                        { value: 'Expired Ads', label: 'Expired Ads' },
                        { value: 'Draft Ads', label: 'Draft Ads' }
                      ]}
                      placeholder="All Ads"
                      parentClass="border rounded-lg text-theme pl-3 py-1"
                      backgroundColor="bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 py-8 px-4 lg:px-10">
                <div className="col-span-12 lg:col-span-5 flex flex-col">
                  <div className="flex flex-row justify-between items-center py-5 pl-6 pr-6 xl:pr-10 2xl:pr-14 bg-white text-sub-theme rounded-[8px] shadow-allsideThick">
                    <span className="flex items-center gap-1">Impressions <span style={{ rotate: '180deg !important' }}><PiWarningCircleBold className="text-[16px] text-[#FF8267] font-extrabold " /> </span></span>
                    <span className="text-[#676767]">2000</span>
                  </div>
                  <div className="flex flex-row justify-between items-center mt-[30px] py-5 pl-6 pr-6 xl:pr-10 2xl:pr-14 bg-white text-sub-theme rounded-[8px] shadow-allsideThick">
                    <span className="flex items-center gap-1">Views <span style={{ rotate: '180deg !important' }}><PiWarningCircleBold className="text-[16px] text-[#FF8267] font-extrabold " /> </span></span>
                    <span className="text-[#676767]">100</span>
                  </div>
                  <div className="flex flex-row justify-between items-center mt-[30px] py-5 pl-6 pr-6 xl:pr-10 2xl:pr-14 bg-white text-sub-theme rounded-[8px] shadow-allsideThick">
                    <span className="flex items-center gap-1">Leads <span style={{ rotate: '180deg !important' }}><PiWarningCircleBold className="text-[16px] text-[#FF8267] font-extrabold " /> </span></span>
                    <span className="text-[#676767]">20</span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-7 lg:pl-[55px] lg:pr-[30px] w-full flex items-center justify-center mt-8 lg:mt-0">
                  <ChartSection />
                </div>
              </div>
            </div>
            {/* Main Section */}

            {/* Sub Section */}
            <div className="w-full xl:w-1/4 bg-white rounded-[10px] shadow-allside px-4 pb-5 xl:pb-0">
              <div className="flex flex-col items-center justify-center">
                <div className="mt-3">
                  <p className="text-[18px] font-medium text-theme font-lexend">
                    Promotions
                  </p>
                </div>
                <div className="max-w-[200px] flex mt-4 justify-center items-center border border-theme w-full rounded-[5px] overflow-hidden">
                  <button
                    type="button"
                    className={`w-[50%] px-1 py-2 col-span-1 text-center text-[10px] font-semibold font-figtree  ${adType === 1
                      ? "bg-theme text-white"
                      : "text-theme hover:bg-theme hover:text-white"
                      }`}
                    onClick={() => setAdType(1)}
                  >
                    Ads Promotion
                  </button>
                  <button
                    type="button"
                    className={`w-[50%] px-1 py-2 col-span-1 text-center text-[10px] font-semibold font-figtree ${adType === 2
                      ? "bg-theme text-white"
                      : "text-theme hover:bg-theme hover:text-white"
                      }`}
                    onClick={() => setAdType(2)}
                  >
                    Business Promotion
                  </button>
                </div>
                <div className="mt-4 bg-[#F2F4F8] rounded-[5px] grid grid-cols-1 px-3 pt-2.5 pb-3.5 w-full">
                  <div className="w-full">
                    <div className="flex flex-row justify-start items-center">
                      <span className="text-[8px] font-figtree text-white px-3 tracking-wider py-1 rounded-[5px] bg-theme">
                        Top Ad
                      </span>
                    </div>
                    <div className="flex flex-row justify-start items-center">
                      <span className="text-[12px] font-figtree text-theme font-bold  mt-1">
                        Best School in Jodhpur
                      </span>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                      <span className="text-[11px] font-figtree text-sub-theme font-semibold  mt-1">
                        Expire on : 17 Aug, 2024
                      </span>
                      <span className="text-[10px] tracking-wide font-figtree text-white px-2 py-1 rounded-[5px] bg-theme-orange">
                        Renew Now
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-2 bg-[#F2F4F8] rounded-[5px] grid grid-cols-1 px-3 pt-2.5 pb-3.5 w-full">
                  <div className="w-full">
                    <div className="flex flex-row justify-start items-center">
                      <span className="text-[8px] font-figtree text-white px-3 tracking-wider py-1 rounded-[5px] bg-theme">
                        Top Ad
                      </span>
                    </div>
                    <div className="flex flex-row justify-start items-center">
                      <span className="text-[12px] font-figtree text-theme font-bold  mt-1">
                        Best School in Jodhpur
                      </span>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                      <span className="text-[11px] font-figtree text-sub-theme font-semibold  mt-1">
                        Expire on : 17 Aug, 2024
                      </span>
                      <span className="text-[10px] tracking-wide font-figtree text-white px-2 py-1 rounded-[5px] bg-theme-orange">
                        Renew Now
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-2 bg-[#F2F4F8] rounded-[5px] grid grid-cols-1 px-3 pt-2.5 pb-3.5 w-full">
                  <div className="w-full">
                    <div className="flex flex-row justify-start items-center">
                      <span className="text-[8px] font-figtree text-white px-3 tracking-wider py-1 rounded-[5px] bg-theme">
                        Top Ad
                      </span>
                    </div>
                    <div className="flex flex-row justify-start items-center">
                      <span className="text-[12px] font-figtree text-theme font-bold  mt-1">
                        Best School in Jodhpur
                      </span>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                      <span className="text-[11px] font-figtree text-sub-theme font-semibold  mt-1">
                        Expire on : 17 Aug, 2024
                      </span>
                      <span className="text-[10px] tracking-wide font-figtree text-white px-2 py-1 rounded-[5px] bg-theme-orange">
                        Renew Now
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Sub Section */}
          </div>
        </div>
        {/* End Business Performance */}

        {/* Transaction History */}
        <div className="col-span-12 mt-12">
          <div className="flex flex-col xl:flex-row gap-6 w-full">
            {/* Main Section */}
            <div className="w-full xl:w-3/4 bg-[#F2F4F8] rounded-[10px] shadow-allside">
              <div className="flex flex-col sm:flex-row justify-between items-center border-b border-gray-200 pb-4 p-4">
                <div className="flex flex-row justify-start items-center font-lexend mb-2 sm:mb-0">
                  <span className="text-[15px] font-bold text-theme leading-[1]">
                    Latest Transactions
                  </span>
                </div>
                <div className="flex flex-row justify-end items-center gap-3">
                  <button
                    type="button"
                    className="text-[14px] font-figtree text-theme px-2.5 py-1 rounded-[5px] border border-theme font-semibold"
                  >
                    Filter
                  </button>
                  <button
                    type="button"
                    className="text-[14px] font-figtree text-theme-orange px-2.5 py-1 rounded-[5px] border border-theme-orange font-semibold"
                  >
                    View All
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-12 p-4">
                <div className="overflow-x-auto col-span-12">
                  <table className="w-[800px] cmd:w-full overflow-auto text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-100 text-[13px] text-center">
                        <th className="p-3 font-medium text-gray-600">
                          S.No.
                        </th>
                        <th className="p-3 font-medium text-gray-600">
                          Order
                        </th>
                        <th className="p-3 font-medium text-gray-600">
                          Transaction ID
                        </th>
                        <th className="p-3 font-medium text-gray-600">
                          Date
                        </th>
                        <th className="p-3 font-medium text-gray-600">
                          Price
                        </th>
                        <th className="p-3 font-medium text-gray-600">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Skeleton Loading */}
                      {recentTransectionLoading &&
                        Array.from({ length: 5 }).map((_, index) => (
                          <tr key={index} className="animate-pulse border-b text-center">
                            <td className="p-3 bg-gray-200 rounded-md">&nbsp;</td>
                            <td className="p-3 bg-gray-200 rounded-md">&nbsp;</td>
                            <td className="p-3 bg-gray-200 rounded-md">&nbsp;</td>
                            <td className="p-3 bg-gray-200 rounded-md">&nbsp;</td>
                            <td className="p-3 bg-gray-200 rounded-md">&nbsp;</td>
                            <td className="p-3 bg-gray-200 rounded-md">&nbsp;</td>
                          </tr>
                        ))}

                      {/* Error Handling */}
                      {recentTransectionError && (
                        <tr>
                          <td colSpan={6} className="p-4 text-red-500 text-center">
                            ⚠️ Failed to load transactions. Please try again.
                          </td>
                        </tr>
                      )}

                      {/* Data Rendering */}
                      {!recentTransectionLoading && !recentTransectionError &&
                        recentTransectionData?.map((transaction: any, index: number) => (
                          <tr key={transaction?.id} className="border-b text-[12px] text-center">
                            <td className="p-3 text-gray-800">{String(index + 1).padStart(2, "0")}</td>
                            <td className="p-3 text-gray-800">
                              <span className="bg-white px-2 py-1 rounded">{transaction?.order}</span>
                            </td>
                            <td className="p-3 text-gray-800">{transaction?.transactionId}</td>
                            <td className="p-3 text-gray-800">{transaction?.dateTime}</td>
                            <td className="p-3 text-gray-800">{transaction?.price}</td>
                            <td className="p-3">
                              <span
                                className={`px-3 py-1 text-xs font-semibold rounded ${transaction?.status === "Completed"
                                  ? "text-[#1A366E] bg-blue-100"
                                  : "text-[#F06C50] bg-red-100 px-4"
                                  }`}
                              >
                                {transaction?.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>

                  </table>
                </div>
              </div>
            </div>
            {/* Main Section */}

            {/* Sub Section */}
            <div className="w-full xl:w-1/4 bg-white rounded-[10px] shadow-allside px-4 pb-5 xl:pb-0">
              <div className="flex flex-col items-center justify-center">
                <div className="mt-3">
                  <p className="text-[18px] font-medium text-theme font-lexend">
                    Add-Ons
                  </p>
                </div>
                <div className="grid grid-cols-2 mt-4 justify-center items-center border border-theme w-full rounded-[5px] overflow-hidden">
                  <button
                    type="button"
                    className={` col-span-1  p-2 text-center text-[13px] font-bold font-figtree  ${adType === 1
                      ? "bg-theme text-white"
                      : "text-theme hover:bg-theme hover:text-white"
                      }`}
                    onClick={() => setAdType(1)}
                  >
                    Extra Ads
                  </button>
                  <button
                    type="button"
                    className={` col-span-1  p-2 text-center text-[13px] font-bold font-figtree ${adType === 2
                      ? "bg-theme text-white"
                      : "text-theme hover:bg-theme hover:text-white"
                      }`}
                    onClick={() => setAdType(2)}
                  >
                    Extra Life
                  </button>
                </div>
                <div className="mb-4 mt-7">
                  <div className="text-[18px] font-bold leading-snug px-5 text-center text-theme font-lexend">
                    You have not any add-on yet
                  </div>
                </div>
                <div className="flex justify-start items-center mt-4">
                  <button
                    type="button"
                    className="bg-theme-orange px-10 py-3 rounded-[5px] text-[14px] text-white"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
            {/* Sub Section */}
          </div>
        </div>
        {/* End Transaction History */}


      </div>
      <FeaturedBusinessCardSlider />

      <div className="section-gap">
        {/* Advertise Your Business */}
        <div className="section-gap sm:px-5">
          <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
            <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
              Advertise Your{" "}
              <span className="text-theme-orange">Business</span>
            </h3>
          </div>
        </div>
        <FeaturedAdsCardSlider />
        <div className="">
          <CourseInfo />
          <ClientFeedback />
        </div>

      </div>
    </>
  );
};

export default page;

