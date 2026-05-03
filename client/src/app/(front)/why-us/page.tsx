"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
// import img from '../../../../public/images/Mgroup.png';
// import img1 from '../../../../public/images/playstor.png'
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import VideoPlayer from "@/components/common/VideoPlayer";
import Testimonials from "@/components/common/Testimonials";
import AxiosHelper from "@/helper/AxiosHelper";
import { FeUsers } from "@/icons/MaterialSymbolsCalendarToday";
import { PiSquaresFour } from "react-icons/pi";
import Faqs from "@/components/common/Faqs";
import { SiTicktick } from "react-icons/si";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { MdContentCopy } from "react-icons/md";
import { BsGraphUp } from "react-icons/bs";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import FeatureAds from "@/components/home/FeatureAdss";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";

interface PolicyListProps {
  id?: number;
  label?: string;
}

const page = () => {
  const [policyLabels, setPolicyLabels] = useState<PolicyListProps[]>([]);

  const fetchData = async () => {
    try {
      const { data } = await AxiosHelper.getData(`get-terms-labels`);
      if (data.data && Object.keys(data.data).length > 0) {
        setPolicyLabels(data.data);
      }
    } catch (error) {
      console.error("Error fetching terms labels:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div className="container mx-auto">
        <div className="p-5 flex w-full flex-col md:flex-row ">
          <div className="flex flex-row md:w-[50%] justify-center w-full mt-5 ">
            <div className=" flex-col xl:m-14 font-figtree text-theme">
              <h1 className=" md:text-[48px] sm:text-[38px] text-[42px] font-extrabold italic leading-tight">
                Download Our
              </h1>
              <h1 className="md:text-[48px] sm:text-[38px] text-[42px]  font-extrabold italic leading-tight">
                <span className="text-[#FF8267]">Android</span> and{" "}
                <span className="text-[#FF8267]">IOS App</span>{" "}
              </h1>
              <h1 className="md:text-[48px] sm:text-[38px] text-[42px]  font-extrabold italic leading-tight">
                for Experience
              </h1>
              <div className="mt-2">
                <p className="text-sub-theme font-lexend font-normal text-[18px] sm:text-[18px] md:text-[22px] ">
                  Want to advertise your business for free?
                  <br />
                  Post free ads on Adpostman
                </p>
                <div className="mt-8">
                  <Image
                    width={340}
                    height={55}
                    src={
                      "/images/google-play-and-apple-app-store-logos-22 (1) 1.png"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
          <div className=" md:w-[50%] w-full flex justify-center mt-5 md:mt-0">
            {/* <Image src={img1} width={350} alt="" /> */}
            <Image
              width={550}
              height={550}
              src={"/images/Mask group.png"}
              alt=""
            />
          </div>

          {/* <div className="subbanner flex justify-center items-center w-[70%] md:w-[95%] sm:pb-5 sm:mr-10"> */}
          {/* <Image src={"/images/Mask group.png"} alt="" /> */}
          {/* </div> */}
        </div>
      </div>
      <div className="custom-container mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 section-gap">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            How Can <span className="text-theme-orange">AdPostman</span> Help
          </h3>
          <p className="font-medium text-base text-[14px] sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <div className="mt-12 m-5">
            <VideoPlayer
              videoUrl="https://www.youtube.com/watch?v=gXFATcwrO-U"
              thumbnail="/images/video_tumb.png"
              autoPlayDelay={5000}
              width="100%"
              height="md:h-400px h-[300px] "
              borderRadius="20px"
            />
          </div>
        </div>

        <div className="mb-12">
          <div className=" flex flex-col items-center justify-center section-gap px-0.5 xs:px-0">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Full Of <span className="text-theme-orange">Features</span>
            </h3>
            <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className=" lg:grid grid-cols-3 gap-12 mt-12 ">
            <div className="col-span-1">
              <div className="w-[80%] lg:w-[320px] mx-auto h-[620px]">
                <img
                  className=" sm:p-2 object-contain w-full md:w-[80%]  lg:w-full text-center h-full"
                  src="images/mobile.png"
                  alt=""
                />
              </div>
            </div>
            <div className="col-span-2 px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 my-7">
                <div className="col-span-1 px-8 pb-5 mb-8 lg:mb-14">
                  <div className="flex items-center gap-2">
                    <FeUsers size={40} color="#0AFFD5" />
                    <span className="text-[23px] font-figtree font-semibold text-[#0F031F]">
                      Payees
                    </span>
                  </div>
                  <p className="text-[18px] font-normal text-lg font-lexend text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Create payees for your most commonly used payment
                    destinations.
                  </p>
                </div>
                <div className="col-span-1 px-8 pb-5 mb-8 lg:mb-14">
                  <div className="flex items-center gap-2">
                    <PiSquaresFour size={40} color="#1F9C9C" />
                    <span className="text-[23px] font-figtree font-semibold text-[#0F031F]">
                      Categories
                    </span>
                  </div>
                  <p className="text-[18px] font-normal text-lg font-lexend text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Group similar transaction destinations for easier operation.
                  </p>
                </div>
                <div className="col-span-1 px-8 pb-5 mb-8 lg:mb-14">
                  <div className="flex items-center gap-2">
                    <MdContentCopy size={40} color="#C827CC" />
                    <span className="text-[23px] font-figtree font-semibold text-[#0F031F]">
                      Multiple budgets
                    </span>
                  </div>
                  <p className="text-[18px] font-normal text-lg font-lexend text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    You can seamlessly switch from a personal budget to a
                    company one.
                  </p>
                </div>
                <div className="col-span-1 px-8 pb-5 mb-8 lg:mb-14">
                  <div className="flex items-center gap-2">
                    <SiTicktick size={40} color="#0AFFD5" />
                    <span className="text-[23px] font-figtree font-semibold text-[#0F031F]">
                      Goal Tracking
                    </span>
                  </div>
                  <p className="text-[18px] font-normal text-lg font-lexend text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Track your transactions and updates the goals you set for
                    various categories
                  </p>
                </div>
                <div className="col-span-1 px-8 mb-8 lg:mb-14 ">
                  <div className="flex items-center gap-2">
                    <BsGraphUp size={40} color="#0A6CFF" />
                    <span className="text-[23px] font-figtree font-semibold text-[#0F031F]">
                      Reports
                    </span>
                  </div>
                  <p className="text-[18px] px-8 font-normal text-lg font-lexend text-[#0F031F] mt-4 text-start md:px-0">
                    Generate insighful reports for your spending habits but also
                    for income trends. Also export to PDF.
                  </p>
                </div>
                <div className="col-span-1 mb-8 lg:mb-14 px-8">
                  <div className="flex items-center gap-2">
                    <HiOutlineBuildingOffice2 size={40} color="#FA01FF" />
                    <span className="text-[20px] font-figtree font-extrabold text-[#0F031F]">
                      Sync with your bank
                    </span>
                  </div>
                  <p className="text-[18px]  font-normal text-lg font-lexend text-[#0F031F] mt-4 text-start md:px-0">
                    Grab all the transactions from your bank statement
                    automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className=" mb-20 m-5 px-4">
          <div className="bg-white w-full grid grid-cols-1 p-5 lg:p-10 rounded-[12px] shadow-allside">
            <div className="">
              <div className="grid grid-cols-2 gap-4 md:my-8 md:flex md:gap-2 justify-around">
                <div className="flex flex-col items-center mb-4 md:mb-0 md:border-r-2 md:pr-8">
                  <span className="text-[36px] sm:text-[30px]  lg:text-[57.83px]  whitespace-nowrap leading-10 font-figtree font-extrabold text-theme mb-3">
                    20K <span className="text-theme-orange">+</span>
                  </span>
                  <span className="lg:text-[19.36px]  cxs:text-[16px] text-[12px] text-center md:text-start  whitespace-nowrap font-figtree font-bold text-[#7E7E7E]">
                    Happy Customers
                  </span>
                </div>
                <div className="flex flex-col items-center mb-4 md:mb-0 md:border-r-2 md:pr-8">
                  <span className="text-[36px] sm:text-[30px] lg:text-[57.83px] leading-10 font-figtree  whitespace-nowrap font-extrabold text-theme  mb-3">
                    20K <span className="text-theme-orange">+</span>
                  </span>
                  <span className="lg:text-[19.36px]  cxs:text-[16px] text-[12px] text-center md:text-start whitespace-nowrap font-figtree font-bold  text-[#7E7E7E]">
                    Happy Customers
                  </span>
                </div>
                <div className="flex flex-col items-center mb-4 md:mb-0 md:border-r-2 md:pr-8">
                  <span className="text-[36px] sm:text-[30px] lg:text-[57.83px]  whitespace-nowrap leading-10 font-figtree font-extrabold text-theme  mb-3">
                    20K <span className="text-theme-orange">+</span>
                  </span>
                  <span className="lg:text-[19.36px] cxs:text-[16px] text-[12px] text-center md:text-start  whitespace-nowrap font-figtree font-bold text-[#7E7E7E]">
                    Happy Customers
                  </span>
                </div>
                <div className="flex flex-col items-center mb-4 md:mb-0 md:pr-8">
                  <span className="text-[36px] sm:text-[30px] lg:text-[57.83px]  whitespace-nowrap leading-10 font-figtree font-extrabold text-theme  mb-3">
                    20K <span className="text-theme-orange">+</span>
                  </span>
                  <span className="lg:text-[19.36px]  cxs:text-[16px] text-[12px] text-center md:text-start  whitespace-nowrap font-figtree font-bold text-[#7E7E7E]">
                    Happy Customers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12 ">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              How <span className="text-theme-orange">AdPostman</span> Works
            </h3>
            <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-4">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="grid grid-cols-1 px-4   md:grid-cols-3 gap-12 mt-12">
            <div className="col-span-1">
              <div className=" flex flex-col   w-full sm:w-[400px]  md:w-auto m-auto md:grid grid-cols-1">
                <div className="p-5 col-span-1 mb-6 md:mb-12 md:py-12">
                  <div className="flex items-center gap-2">
                    <PiSquaresFour
                      className="bg-[#F2F4F8] w-[59.1px] h-[56.42px]"
                      color="#FF8267"
                    />
                    <span className="lg:text-[40px] md:text-[24px] text-[40px] font-figtree font-semibold text-[#0F031F]">
                      Categories
                    </span>
                  </div>
                  <p className=" text-[22.27] font-normal text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Group similar transaction destinations for easier operation.
                  </p>
                </div>
                <div className="p-5 col-span-1 mb-6 md:mb-12">
                  <div className="flex items-center gap-2">
                    <PiSquaresFour
                      className="bg-[#F2F4F8] w-[59.1px] h-[56.42px]"
                      color="#FF8267"
                    />
                    <span className="lg:text-[40px] md:text-[24px] text-[40px] font-figtree font-semibold text-[#0F031F]">
                      Categories
                    </span>
                  </div>
                  <p className="font-normal text-[22.27]  text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Group similar transaction destinations for easier operation.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <div className=" w-[100%] h-full md:h-[550px]">
                <img
                  className="w-[570.8] m-auto h-[677.1]"
                  src="images/work.png"
                  alt=""
                />
              </div>
            </div>
            <div className=" col-span-1">
              <div className=" flex flex-col w-full sm:w-[400px] md:w-auto m-auto md:grid grid-cols-1">
                <div className="p-5 col-span-1 mb-6 md:mb-12  md:py-12">
                  <div className="flex items-center gap-2">
                    <PiSquaresFour
                      className="bg-[#F2F4F8] w-[59.1px] h-[56.42px]"
                      color="#FF8267"
                    />
                    <span className="lg:text-[40px] md:text-[24px] text-[40px] font-figtree font-semibold text-[#0F031F]">
                      Categories
                    </span>
                  </div>
                  <p className="font-normal text-[22.27]  text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Group similar transaction destinations for easier operation.
                  </p>
                </div>
                <div className="p-5 col-span-1 mb-6 md:mb-12">
                  <div className="flex items-center gap-2">
                    <PiSquaresFour
                      className="w-[59.1px] h-[56.42px]"
                      color="#FF8267"
                    />
                    <span className="lg:text-[40px] md:text-[24px] text-[40px] font-figtree font-semibold text-[#0F031F]">
                      Categories
                    </span>
                  </div>
                  <p className="font-normal text-[22.27]  text-[#0F031F] mt-4 text-start px-0.5 md:px-0">
                    Group similar transaction destinations for easier operation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-5">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              What <span className="text-theme-orange">People</span> Say's
            </h3>
            <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className=" mb-20 px-4">
            <Testimonials />
          </div>
        </div>

        <div className="md:mb-24  px-4 section-gap">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-between bg-white md:p-12 p-5 rounded-lg  shadow-allsideThick max-w-6xl mx-auto mt-8">
            {/* Left Side - Text and Buttons */}
            <div className="text-center md:text-left">
              <h2 className="text-[24px] sm:text-[34px] lg:text-[42px] font-figtree font-extrabold mb-4 text-theme">
                Download <span className="text-theme-orange">Adpostman</span>{" "}
                App Now
              </h2>
              <p className="text-[#0F031F]  font-lexend sm:text-[22.27] m mb-6">
                Group similar transaction <br /> destinations for easier
                operation.
              </p>
              <div className="flex justify-center md:justify-start gap-4">
                {/* Google Play Button */}
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/images/google-play-button.png"
                    alt="Google Play"
                    width={135}
                    height={40}
                    className="object-contain"
                  />
                </a>
                {/* App Store Button */}
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/images/app-store-button.png"
                    alt="App Store"
                    width={135}
                    height={40}
                    className="object-contain"
                  />
                </a>
              </div>
            </div>

            {/* Right Side - Mobile Mockup */}
            <div className=" relative">
              <div className="absolute mt-14 sm:w-[350px] sm:h-[395px] people bottom-[20px] right-0 translate-y-[43%] md:bg-[url('/images/work.png')] bg-top">
                {/* <Image
                  src="/images/work.png"
                  alt="Adpostman App Preview"
                  width={250}
                  height={500}
                  className="object-contain "
                /> */}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Frequently Asked{" "}
              <span className="text-theme-orange">Questions</span>
            </h3>
            <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="mt-12">
            <Faqs />
          </div>
        </div>
        <div className=" mb-6 md:mb-12">
          <FeaturedBusinessCardSlider />
        </div>
        <div className="section-gap">
          {/* Advertise Your Business */}
          <div className="">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>
          <div className=" mb-6 md:mb-12">
            <FeaturedAdsCardSlider />
          </div>
          {/* Free Course & what our users say */}
          <div className="mb-12">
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
