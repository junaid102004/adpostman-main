"use client";

import React, { useState, useCallback, useEffect } from "react";
import { GoogleMapsEmbed } from "@next/third-parties/google";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useParams } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import VideoPlayer from "@/components/common/VideoPlayer";
import OrangeButton from "@/components/common/OrangeButton";
import GreyButton from "@/components/common/GreyButton";
import AxiosHelper from "@/helper/AxiosHelper";
import { FaRegThumbsUp, FaRegThumbsDown } from "react-icons/fa";

import {
  ArrowLeftButton,
  ArrowRightButton,
} from "@/components/common/ArrowLeftButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import PostAd from "@/components/common/PostAd";
import TagsListButton from "@/components/common/TagsListButton";
// import SponsoredAds from "@/components/common/SponsoredAds";
// import SponsoredBusiness from "@/components/common/SponsoredBusiness";
import SubHeading from "@/components/home/SubHeading";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import {
  Fa6BrandsFacebookF,
  Fa6BrandsYoutube,
  Fa6BrandsLinkedinIn,
  Fa6BrandsInstagram,
  Fa6BrandsXTwitter,
  MdiEmailOutline,
  MdiTag,
  HugeiconsMessageMultiple01,
  BiReply,
  MaterialSymbolsKidStar,
  MdiCircle,
  HugeiconsGlobe02,
  LogosWhatsappIcon,
  FluentMailRead24Regular,
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
  MaterialSymbolsNestClockFarsightAnalogOutline,
  MaterialSymbolsAttachFile,
  IconamoonLike,
  RiPriceTag3Line,
  MdiPrinterOutline,
  BxErrorAlt,
  MaterialSymbolsPhoneInTalk,
  MaterialSymbolsMailSharp,
  MaterialSymbolsLocationOn,
} from "@/icons/MaterialSymbolsCalendarToday";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import LoadingPlaceholder from "@/components/common/LoadingPlaceholder";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import { Ad, Business } from "@/interfaces/common.interface";
import { AxiosError } from "axios";
import Image from "next/image";
import { px } from "framer-motion";
import FeatureBusinessCard from "@/components/common/FeaturedBusiness";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";
import SponsoredBusiness from "@/components/common/SponsoredBusiness";
import moment from "moment";
import Link from "next/link";

SwiperCore.use([Navigation, Pagination]);

interface BusinessPreviewProps {
  prevData: any; // Replace 'any' with the appropriate type if known
}

const BusinessPreview: React.FC<BusinessPreviewProps> = ({ prevData }) => {
  const {
    data: bannerData,
    loading: bannerLoading,
    error: bannerError,
    isActive: cateActive,
  } = useFetchApiData<any>({ pageAPI: pageAPI?.business2, type: "banner" });
  useEffect(() => {
    // console.log("login data",bannerData);
    // console.log("data",bannerData);
    // console.log("Image URL: ", bannerData?.[0]?.image);
  });
  const { slug } = useParams();
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState<string>("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [imageError, setImageError] = useState(false);
  const [ads, setAds] = useState<Ad[]>([]);
  const address = {
    street: "Solanki Dairy, Shikargarh",
    city: "Jodhpur",
    state: "Rajasthan",
    country: "India",
    zipcode: "342001",
  };
  const {
    data: businessData,
    error: businessError,
    loading: businessLoading,
  } = useFetchApiData<any>({
    url: `getBusinesses/${slug}`,
  });
  console.log("businessData", businessData);
  const apiKey = "AIzaSyDOtPPlkcFthnWLYlcXCIfDakO3tM-GHPY";
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  const getYouTubeThumbnail = (url?: string) => {
    if (!url) return "/images/default_thumbnail.jpg"; // Return default thumbnail if URL is missing

    const match = url.match(
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    );
    return match
      ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
      : "/images/default_thumbnail.jpg";
  };

  useEffect(() => {
    const fetchData2 = async () => {
      try {
        const { data } = await AxiosHelper.getData("businesses/featured");
        setFeatureBusinesses(data?.data);
      } catch (error) {
        console.error("Error fetching featured advertisements:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData2();
  }, []);

  const getAdsByUser = useCallback(async (retries = 3, delay = 1000) => {
    try {
      const { data } = await AxiosHelper.getData("/ads");
      setAds(data?.data); // Set the fetched ads data
    } catch (error: unknown) {
      console.error("Error details:", error);

      // Assert the error as AxiosError
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === 429 && retries > 0) {
        // If we encounter a 429 error, wait for a delay and retry
        console.warn("Too many requests, retrying...");
        setTimeout(() => {
          getAdsByUser(retries - 1, delay); // Retry after delay
        }, delay);
      } else {
        // If we've exhausted retries or received a different error
        console.error("Failed to fetch ads:", axiosError);
      }
    } finally {
      setLoading(false);
    }
  }, []); // Empty dependency array ensures this function is created only once); // Empty dependency array ensures this function is created only once

  useEffect(() => {
    getAdsByUser(); // Call the function on component mount
  }, [getAdsByUser]);
  const Allicons = [
    { component: <Fa6BrandsYoutube size={17} />, color: "#3A4E5F" },
    { component: <Fa6BrandsFacebookF size={17} />, color: "#3A4E5F" },
    { component: <Fa6BrandsLinkedinIn size={17} />, color: "#3A4E5F" },
    { component: <Fa6BrandsInstagram size={17} />, color: "#3A4E5F" },
    { component: <Fa6BrandsXTwitter size={17} />, color: "#3A4E5F" },
    { component: <MdiEmailOutline size={17} />, color: "#3A4E5F" },
  ];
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
  const convertTo12HourFormat = (time: string | undefined) => {
    if (!time) return "";

    // If the time does not contain a colon, append ":00"
    if (time.indexOf(":") === -1) {
      time = time + ":00";
    }

    const [hoursStr, minutesStr] = time.split(":");
    const hours = parseInt(hoursStr, 10);
    // If minutesStr is undefined or not a number, default to 0
    const minutes = minutesStr ? parseInt(minutesStr, 10) : 0;
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = isNaN(minutes)
      ? "00"
      : minutes.toString().padStart(2, "0");

    return `${formattedHours}:${formattedMinutes} ${period}`;
  };
  // Define all 7 days of the week
  const allDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  // Ensure all days exist, defaulting to "Closed" if missing
  const formattedOpeningHours = allDays.map((day) => {
    const foundDay = prevData?.opening_hours?.find(
      (openingHour: any) => openingHour.day === day
    );

    return foundDay || { day, open: "00:00", close: "00:00" }; // Default to Closed if not found
  });

  // Check if all days are closed
  const isAlwaysOpen = formattedOpeningHours.every(
    (day) => day.open === "00:00" && day.close === "00:00"
  );

  return (
    <div className="grid grid-cols-1 mx-auto">
      {/* <CommonBanner
  image={bannerData?.[0]?.image} // Accessing the image of the first object in the array
  type={0}
  firstHeadingText={{
    text: bannerData?.[0]?.title || "Default Title", // Fallback to a default value
    color: "#FF8267", // Set a default color or use a dynamic value if available
  }}
/> */}

      <div className="custom-container mx-auto">
        {/* Heading */}
        {/* Banner */}
        <div className="grid grid-cols-1  items-center  bd-cover md:justify-center px-0.5 mb-5">
          <div className="col-span-1  w-full xxs:h-[200px] md:h-[512px] object-contain">
            {!prevData?.banner || imageError ? (
              <div className="w-full h-full bg-gray-100 rounded-[17px]"></div>
            ) : (
              <img
                className="w-full h-full rounded-[17px]"
                src={prevData?.banner}
                alt=""
              />
            )}
          </div>
          <div className="col-span-4 grid cxs:grid-cols-5 xxs:grid-cols-4 gap-5  cxs:px-9 relative">
            <div className="xxs:hidden cxs:block px-5 col-span-1 relative">
              <div className="bg-white shadow-allsideThick lg:w-[160px] w-[120px] h-[120px]  lg:h-[160px] cmd:w-[140px] cmd:h-[140px] rounded-full flex flex-col items-center justify-center absolute top-0 left-4 -translate-y-20">
                <img
                  className="w-full h-full object-contain rounded-full"
                  src={prevData?.logo}
                  alt="User Avatar"
                  onError={() => setImageError(true)}
                  style={{
                    display: imageError || !prevData?.logo ? "none" : "block",
                  }}
                />
                {/* Show gray skeleton if image is missing or failed to load */}
                {(!prevData?.logo || imageError) && (
                  <div className="h-full w-full bg-gray-100 rounded-full"></div>
                )}
                {/* 
                <p className="pl-6 cxs:flex items-center text-green-500 text-[12px] xxs:mt-2 font-lexend whitespace-nowrap gap-1">
                  <MdiCircle size={12} />
                  <span>User is Online now!</span>
                </p> */}
              </div>
            </div>
            <div className="xxs:pl-0 md:pl-5 col-span-4 md:flex md:flex-row xxs:flex-col flex justify-between lg:items-center xxs:items-start md:items-start">
              <div className="cxs:hidden xxs:block px-5 col-span-1 mb-[90px] relative">
                <div className="max-w-[190px]  shadow-allsideThick   w-full h-[190px] xxs:w-[90px] xxs:h-[90px] rounded-full flex flex-row items-center justify-between absolute left-[2rem] top-[65px] -translate-y-20">
                  <img
                    className="w-full h-full object-contain rounded-full"
                    src={prevData?.logo}
                    alt="User Avatar"
                    onError={() => setImageError(true)}
                    style={{
                      display: imageError || !prevData?.logo ? "none" : "block",
                    }}
                  />
                  {/* Show gray skeleton if image is missing or failed to load */}
                  {(!prevData?.logo || imageError) && (
                    <div className="h-full w-full bg-gray-100 rounded-full"></div>
                  )}
                  <p className="xs:pl-[40px] pl-[25px] text-green-500 xxs:text-[12px] lg:text-[14px] whitespace-nowrap mt-2 mb-8 flex items-center gap-1">
                    <MdiCircle size={16} />
                    User is Online now!
                  </p>
                </div>
              </div>

              <div className="xxs:pl-4 cxs:pl-[50px] md:pl-0">
                <h3 className="font-extrabold text-theme font-figtree text-[40px]">
                  {prevData?.business_name}
                </h3>
                <div className="flex gap-1 mt-2 items-center">
                  <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                  <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                  <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                  <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                  <MaterialSymbolsKidStar size={16} />
                  <p className="text-[#6F6D6D] font-lexend  font-normal text-[12px]">
                    4.1
                  </p>
                </div>
                <div className="flex gap-2 mt-2 items-center">
                  <div className="flex items-center justify-center border border-[#5162FF] px-2 py-1 rounded-[8px] text-[#5162FF] font-medium text-[12px]">
                    Services
                  </div>
                </div>
              </div>

              <div className="xxs:pl-4 cxs:pl-[50px] md:pl-0 flex flex-col items-center">
                <div className="flex lg:flex-row xxs:flex-col lg:gap-3  w-full mt-2">
                  <div className="flex lg:flex-row xxs:flex-row  gap-3 w-full">
                    <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-[16px]">
                      <div className="w-[35px] h-[35px] bg-[#F2F4F8] text-sub-theme rounded-full flex items-center justify-center">
                        <IconamoonLike size={16} />
                      </div>
                      {prevData?.likes} Likes
                    </div>
                    <div className="flex flex-row gap-2 items-center justify-center text-sub-theme font-medium text-[16px]">
                      <div className="w-[35px] h-[35px] bg-[#F2F4F8] text-sub-theme rounded-full flex items-center justify-center">
                        <MaterialSymbolsVisibilityOutline size={16} />
                      </div>
                      {prevData?.views} Views
                    </div>
                  </div>

                  <div className="flex md:mt-2 lg:mt-0 lg:flex-row xxs:flex-row md:mb-3 lg:mb-0 md:gap-4 items-center justify-center font-lexend font-normal text-sub-theme text-[16px] w-full">
                    <div className="w-[35px] h-[35px] bg-[#F2F4F8] text-theme rounded-full flex items-center justify-center">
                      <MaterialSymbolsLocationOnOutline size={16} />
                    </div>
                    <span className="whitespace-nowrap">
                      {prevData?.city?.name || "Location not specified"}
                      {prevData?.state?.name ? `, ${prevData.state.name}` : ""}
                      {prevData?.country?.name
                        ? `, ${prevData.country.name}`
                        : ""}
                    </span>
                  </div>
                </div>
                <div className="w-full mt-2">
                  <div className="flex flex-row font-lexend font-medium items-center justify-end gap-2 lg:gap-3 ">
                    <SubHeading
                      text={"New"}
                      backgroundColor={"#5162FF"}
                      textColor={"#ffffff"}
                    />
                    <SubHeading
                      text={"Featured"}
                      backgroundColor={"#51B27E"}
                      textColor={"#ffffff"}
                    />
                    <SubHeading
                      text={"Popular"}
                      backgroundColor={"#FBA72A"}
                      textColor={"#ffffff"}
                    />
                  </div>
                  <p className=" text-sub-theme text-[15px] xxs:pl-2 lg:pl-0 mt-5 font-lexend font-normal my-3 lg:text-right">
                    Member Since:{" "}
                    {prevData?.createdAt
                      ? moment(prevData.createdAt).fromNow(true) // e.g., "3 years"
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Story */}
        <div className="grid md:grid-cols-3 xxs:grid-cols-1  gap-2 mt-8 ">
          <div className="xxs:hidden md:block col-span-1 xxs:mt-4 md:mt-0 p-3">
            <VideoPlayer
              videoUrl={businessData?.video}
              thumbnail={getYouTubeThumbnail(prevData?.video)}
              autoPlayDelay={5000}
              width="100%"
              height="294px"
              borderRadius="11px"
            />
          </div>
          <div className="col-span-2 md:p-3">
            <div className="flex flex-row flex-wrap items-center justify-between mb-4">
              <h3 className="text-theme pl-5 font-bold text-[22px]">
                Brand Story
              </h3>
              <div className="text-theme text-[13px] font-medium p-2 bg-[#F2F4F8]">
                <span>Business Id: {prevData?.uniqueId}</span>
              </div>
            </div>
            <div className="my-6 px-4 sm:px-6">
              <p
                className="text-[#6F6D6D] md:text-[15px] xxs:text-[15px] font-medium leading-relaxed"
                dangerouslySetInnerHTML={{ __html: prevData?.story }}
              ></p>
            </div>

            <div className="md:hidden mt-4 col-span-1 md:p-3">
              <VideoPlayer
                videoUrl={businessData?.video}
                thumbnail={getYouTubeThumbnail(prevData?.video)}
                autoPlayDelay={5000}
                width="100%"
                height="294px"
                borderRadius="11px"
              />
            </div>
          </div>
          <div className="col-span-3 p-3">
            <h3 className="text-theme font-bold text-[25px] mb-8">
              Business Specialties
            </h3>
            <div className="text-theme text-[15px] font-medium">
              <div className="grid grid-cols-1  cxs:grid-cols-2 md:grid-cols-3 gap-5">
                {/* Repeated div elements */}
                {prevData?.specialities.map((speciality: any) => {
                  return (
                    <div
                      className="col-span-1 flex flex-row flex-wrap justify-start items-center gap-2"
                      key={speciality}
                    >
                      <span className="w-[12px] h-[12px] rounded-full bg-theme"></span>
                      <span className="text-[15px] font-medium">
                        {speciality}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {/* Tags */}
        <div className="mx-4 section-gap flex items-center grid grid-cols-5 border shadow-allside xxs:p-3 md:p-5 gap-2  bg-white rounded-[5px]">
          <div className="col-span-1">
            <div className="flex items-center xxs:gap-2 md:gap-3">
              <div className="xxs:w-[30px] xxs:h-[30px] md:w-[36px] md:h-[36px]  bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MdiTag size={15} />
              </div>
              <h3 className="font-bold text-[#3A4E5F] xxs:text-[12px] md:text-[18px]">
                Tags
              </h3>
            </div>
          </div>
          <div className="col-span-4">
            <div className="flex items-center gap-4 overflow-x-auto scrollbar-hidden">
              <div className="text-sub-theme bg-white cursor-pointer rounded-[6px] px-3 py-1 capitalize font-figtree text-[14px] font-semibold whitespace-nowrap">
                <TagsListButton tags={prevData?.business_tag} />
              </div>
            </div>
          </div>
        </div>

        {/* Business Gallery */}
        <div className="section-gap px-5 relative  ">
          <div className="mb-6 flex items-center flex-row justify-between relative">
            <div className="text-start   xxs:text-[20px] md:text-[25px]   font-figtree font-bold text-theme">
              Business Gallery
            </div>

            {/* On smaller devices (below md), place the buttons to the right of the text */}
            <div className="2xl:hidden flex items-center space-x-4">
              <div className="custom-prev-business-gallery z-10">
                <ArrowLeftButton />
              </div>
              <div className="custom-next-business-gallery z-10">
                <ArrowRightButton />
              </div>
            </div>
          </div>

          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={25}
              slidesPerView={1}
              navigation={{
                prevEl: ".custom-prev-business-gallery",
                nextEl: ".custom-next-business-gallery",
              }}
              loop={true}
              breakpoints={{
                320: {
                  slidesPerView: 1, // 1 image for extra small (xxs to xs) devices
                },
                550: {
                  slidesPerView: 2, // 2 images for small (xs to md) devices
                },
                840: {
                  slidesPerView: 3, // 3 images for medium (md) to large (lg) devices
                },
                1110: {
                  slidesPerView: 4, // 3 images for medium (md) to large (lg) devices
                },
              }}
            >
              {prevData?.gallery?.map((image: any, index: number) => (
                <SwiperSlide>
                  {/* <div
                                    key={index}
                                    className="bg-white border   sm:h-[250px] sm:w-[250px]   lg:h-[275px] m-auto lg:w-[275px] cxs:h-[230px] cxs:w-[230px] xxs:h-[300px] xxs:w-[300px] rounded-[10px] overflow-hidden"
                                  >
                                    <div className="w-full h-full">
                                      <img
                                        className="w-full h-full object-cover"
                                        src={image}
                                        alt="Image 1"
                                      />
                                    </div>
                                  </div> */}
                  <div className="bg-white border   sm:h-[200px] sm:w-[200px]    lg:h-[225px] m-auto lg:w-[220px] cxs:h-[230px] cxs:w-[200px] xxs:h-[300px] xxs:w-[250px]  rounded-[10px] overflow-hidden">
                    <div key={index} className="w-full h-full">
                      <img
                        className="w-full h-full object-cover"
                        src={image}
                        alt="Image 1"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Keep the buttons in top right position for medium and larger screens */}
            <div className="xxs:hidden 2xl:block custom-prev-business-gallery absolute left-0 top-1/2 z-10 translate-x-[-110%]">
              <ArrowLeftButton />
            </div>
            <div className="xxs:hidden 2xl:block custom-next-business-gallery absolute right-0 top-1/2 z-10 translate-x-[110%]">
              <ArrowRightButton />
            </div>
          </div>
        </div>

        {/* Attachments */}

        <div className="section-gap bg-[#EBF0FA] mx-4 rounded-[31px] md:h-[160px]  p-5 flex flex-row flex-wrap items-center justify-between">
          <h3 className="text-theme  font-figtree font-bold text-[25px]  mb-2 text-center">
            Attachments
          </h3>
          <div className="flex flex-row  flex-wrap items-center justify-center md:pr-8 gap-4 py-4">
            <div className="flex items-center justify-center  w-[50px] h-[60px]">
              <img
                className="w-full h-full"
                src="/images/pdf_logo.png"
                alt=""
              />
            </div>
            <div className="flex items-center justify-center  w-[50px] h-[60px]">
              <img
                className="w-full h-full"
                src="/images/file_logo.png"
                alt=""
              />
            </div>
          </div>
        </div>

        {/* Contact us */}
        <h2 className="font-figtree md:pl-4 xxs:pl-7 px-4 font-bold xxs:text-[20px] md:text-[25px] md:mb-5 xxs:mb-4 section-gap text-theme">
          Contact Us
        </h2>
        <div className="mx-4 bg-white xxs:px-3  lg:px-4 rounded-[16px] shadow-2xl md:p-5 flex cxs:flex-row xxs:flex-col flex-wrap items-center ">
          <div className=" xxs:px-0 justify-between lg:px-6 w-full rounded-[16px] mt-2 flex cxs:flex-row xxs:flex-col md:items-center ">
            <div className="flex flex-col md:gap-0 md:mt-0 xxs:mt-2 mb-5 xxs:gap-2">
              <div className="flex gap-3 md:justify-end md:mb-8 xxs:mb-4">
                <button className="bg-theme-orange border border-gray-300 border-solid px-4 py-2 text-center font-bold md:w-[150px] font-figtree md:text-[14px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-center items-center">
                  <HugeiconsMessageMultiple01 color="white" size={16} />
                  <span className="text-white">Chat</span>
                </button>
                <button className="border bg-theme border-gray-300 border-solid px-4 py-2 text-center font-bold font-figtree md:w-[150px] md:text-[14px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-center items-center">
                  <FluentMailRead24Regular color="white" size={16} />
                  <span className="text-white">Message</span>
                </button>
              </div>

              <div className="flex gap-2 h-[40px] bg-[#F2F4F8] justify-end mb-2 xxs:w-[200px] md:w-full">
                <button className="w-[310px] border border-gray-300 border-solid text-center font-bold font-lexend md:text-[15px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-start md:items-center overflow-hidden md:flex-nowrap">
                  <span className="bg-[#F2F4F8] h-full flex items-center px-3">
                    <LogosWhatsappIcon />
                  </span>
                  <span className="text-theme font-lexend font-normal xxs:px-2 md:px-4 py-2 md:whitespace-nowrap">
                    Chat Via Whatsapp
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 justify-end items-center">
              {!prevData?.website ? null : (
                <Link
                  href={prevData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#3A4E5F] hover:underline"
                >
                  <HugeiconsGlobe02 color="#3A4E5F" size={22} />
                  <span>Visit My Website</span>
                </Link>
              )}
              <div className="flex flex-row flex-wrap md:justify-center  items-center gap-3 mb-2">
                <div className="flex items-center justify-center xxs:gap-2 md:gap-2 lg:gap-3">
                  {icons
                    ?.filter(
                      (icon) =>
                        icon.component.type !== MdiEmailOutline && // Exclude MdiEmailOutline
                        businessData?.social_profile?.[icon.name] // Only include available profiles
                    )
                    ?.map((icon, index) => {
                      let profileUrl =
                        businessData?.social_profile?.[icon.name];

                      // Ensure proper URL format based on platform
                      const socialBaseUrls: { [key: string]: string } = {
                        facebook: "https://www.facebook.com/",
                        twitter: "https://twitter.com/",
                        instagram: "https://www.instagram.com/",
                        linkedin: "https://www.linkedin.com/in/",
                      };

                      // Get the base URL for the specific platform
                      if (profileUrl && !profileUrl.startsWith("http")) {
                        profileUrl = socialBaseUrls[icon.name] + profileUrl;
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
                              hoveredIndex === index ? "#FF6347" : icon.color,
                          })}
                        </a>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-4 px-0 xxs:mt-4 cxs:mt-0 w-full lg:px-6 mb-3 ">
            <div className="flex cxs:flex-row xxs:flex-col flex-wrap xxs:gap-1.5 md:gap-1.5 lg:gap-3 justify-around md:items-center bg-[#f2f4f8] rounded-[7px] lg:h-[82px] p-3">
              <div className="flex flex-row flex-wrap gap-3">
                <MaterialSymbolsPhoneInTalk color="#FF8267" size={24} />
                <span className="text-[#7C7979] font-lexend text-[16px] ">
                  {prevData?.phone}
                </span>
              </div>
              <div className="flex flex-row flex-wrap gap-3">
                <MaterialSymbolsMailSharp color="#FF8267" size={24} />
                <span className="text-[#7C7979] font-lexend text-[16px]">
                  {prevData?.email}
                </span>
              </div>
              <div className="flex flex-row  gap-3">
                <MaterialSymbolsLocationOn color="#FF8267" size={24} />
                <span className="text-[#7C7979] font-lexend text-[16px]">
                  {`${prevData?.city?.name || "Location not specified"}${
                    prevData?.state?.name ? `, ${prevData?.state.name}` : ""
                  }${
                    prevData?.country?.name ? `, ${prevData?.country.name}` : ""
                  }`}{" "}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="grid md:grid-cols-3 grid-cols-1 gap-4 md:px-3 xl:px-0 mx-4 section-gap md:mx-0 ">
            {/* Description */}
            <div className="md:col-span-2 col-span-1 md:pr-3">
              <h3 className="text-theme font-bold  xxs:text-[20px] md:text-[25px]  mb-8">
                Location Map
              </h3>
              <div className="p-3 border-2 rounded-2xl h-[439px]">
                {/* <MapComponent address={address} /> */}
                <GoogleMapsEmbed
                  apiKey={apiKey}
                  height={"100%"}
                  width="100%"
                  mode="place"
                  q={`${address.street}, ${address.city} ,${address.state}, ${address.zipcode}`}
                />
              </div>
            </div>
            {/* Sidebar */}
            <div className="col-span-1">
              <h3 className="text-theme font-bold xxs:mt-4 md:mt-0 xxs:text-[20px] md:text-[25px] mb-10">
                Business Hours
              </h3>
              <div className="flex flex-row flex-wrap items-center justify-start gap-3 mb-3">
                {(prevData?.opening_hours.length === 0 || isAlwaysOpen) && (
                  <div className="flex items-center justify-center py-2.5 px-5 bg-green-500 text-white rounded-[9px] w-full">
                    Always Open
                  </div>
                )}

                {/* Render opening hours */}
                {!isAlwaysOpen &&
                  formattedOpeningHours.map(
                    (openingHour: any, index: number) => (
                      <div
                        key={index}
                        className="text-sm md:text-xs cmd:text-sm flex flex-row items-center justify-between md:justify-start mb-[17px] gap-x-5 cmd:gap-x-8 text-theme"
                      >
                        {/* Day Name */}
                        <div className="flex items-center justify-center py-2.5 px-5 bg-[#F2F4F8] rounded-[9px] w-[35%] lg:w-[30%]">
                          {openingHour?.day}
                        </div>

                        {/* If the business is closed, show "Closed" */}
                        {openingHour?.open === "00:00" || !openingHour?.open ? (
                          <div className="flex items-center justify-center py-2.5 px-5 bg-theme-orange text-white rounded-[9px] w-[149px]">
                            Closed
                          </div>
                        ) : (
                          <div className="text-theme font-medium">
                            {convertTo12HourFormat(openingHour?.open)} to{" "}
                            {convertTo12HourFormat(openingHour?.close)}
                          </div>
                        )}
                      </div>
                    )
                  )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Business*/}

        {/* Description 3 */}
      </div>
    </div>
  );
};

export default BusinessPreview;
