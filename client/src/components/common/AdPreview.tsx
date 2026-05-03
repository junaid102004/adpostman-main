"use client";

import React, { useState } from "react";
import { GoogleMapsEmbed } from "@next/third-parties/google";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useParams } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import VideoPlayer from "@/components/common/VideoPlayer";
import OrangeButton from "@/components/common/OrangeButton";
import {
  ArrowLeftButton,
  ArrowRightButton,
} from "@/components/common/ArrowLeftButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import PostAd from "@/components/common/PostAd";
import TagsListButton from "@/components/common/TagsListButton";
import ImageSlider2 from "@/components/common/ImageSlider";
import SponsoredAds from "@/components/common/SponsoredAds";
import SponsoredBusiness from "@/components/common/SponsoredBusiness";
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
  MaterialSymbolsPhoneInTalkOutline,
} from "@/icons/MaterialSymbolsCalendarToday";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { IoShareSocialOutline } from "react-icons/io5";
import Link from "next/link";
import moment from "moment";

SwiperCore.use([Navigation, Pagination]);

interface AdPreviewProps {
  prevData: any; // Replace 'any' with the appropriate type if known
}

const AdPreview: React.FC<AdPreviewProps> = ({ prevData }) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const address = {
    street: "Solanki Dairy, Shikargarh",
    city: "Jodhpur",
    state: "Rajasthan",
    zipcode: "342001",
  };

  const apiKey = "AIzaSyDOtPPlkcFthnWLYlcXCIfDakO3tM-GHPY";
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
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
  const getYouTubeThumbnail = (url?: string) => {
    if (!url) return "/images/default_thumbnail.jpg"; // Return default thumbnail if URL is missing

    const match = url.match(
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    );
    return match
      ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
      : "/images/default_thumbnail.jpg";
  };

  const icons = [
    { name: "facebook", component: <Fa6BrandsFacebookF color="#3A4E5F" /> },
    { name: "youtube", component: <Fa6BrandsYoutube color="#3A4E5F" /> },
    { name: "linkedin", component: <Fa6BrandsLinkedinIn color="#3A4E5F" /> },
    { name: "instagram", component: <Fa6BrandsInstagram color="#3A4E5F" /> },
    { name: "x", component: <Fa6BrandsXTwitter color="#3A4E5F" /> },
  ];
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
    <div>
      <div className="grid grid-cols-1 mx-auto">
        {/* Banner */}
        <div className="grid grid-cols-1 items-center justify-center lg:mt-[2px]  mb-5 px-3 xl:px-0">
          <div className="flex flex-row items-center justify-between flex-wrap gap-3 w-full">
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MaterialSymbolsLocationOnOutline size={16} />
              </div>
              {prevData?.cities?.name}, {prevData?.states?.name},{" "}
              {prevData?.countries?.name}
            </div>
            <div className="flex items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              Ad ID : {prevData?.uniqueId}
            </div>
            <div className="flex items-center justify-center px-4 py-1 rounded-[8px] text-sub-theme bg-[#f2f4f8] font-medium text-sm md:text-[16px]">
              Services
            </div>
          </div>
          <div className="mt-5">
            <ImageSlider2 images={prevData?.image} />
          </div>
          <div className="flex flex-row items-center justify-between flex-wrap gap-3 w-full mt-2">
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MaterialSymbolsNestClockFarsightAnalogOutline size={22} />
              </div>
              {moment(prevData?.createdAt).format("MMMM D, YYYY | h:mm A")}
            </div>
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <IconamoonLike size={22} />
              </div>
              60 Likes
            </div>
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MaterialSymbolsVisibilityOutline size={22} />
              </div>
              255 Views
            </div>
          </div>
        </div>

        {/* Short description */}
        <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-12 mx-4 md:mx-0">
          {/* Description */}
          <div className="md:col-span-2 col-span-1 md:px-3 py-3">
            <div className="flex flex-row flex-wrap justify-between items-center gap-2">
              <span className="text-theme font-bold text-[30px]">
                Description
              </span>
              <div className="px-2 py-1 rounded-md flex flex-row gap-2 items-center justify-center text-white bg-theme font-medium text-[18px]">
                <RiPriceTag3Line color="#fff" size={20} />${prevData?.price} (
                {prevData?.price_type == 1 ? `Fixed` : `Percent`})
              </div>
            </div>

            <div className="mt-5">
              <div
                dangerouslySetInnerHTML={{ __html: prevData?.description }}
              />
              {/* <p className="text-[#6E6D6D] font-medium text-[16px] mb-2">
                How this one is possible, in this blog we can discuss all things
                which will help in starting your own business without investing
                any money in property and even in other resources.
              </p>
              <p className="text-[#6E6D6D] font-medium text-[16px] mb-2">
                For that first, you need to understand what eCommerce is and how
                to start your own eCommerce business from any location? is
                the in Jodhpur and helps people to start their own ecommerce
                platform.
              </p>
              <p className="text-[#6E6D6D] font-medium text-[16px] mb-2">
                Ecommerce is the name niche that we prefer when we have products
                and want to sell them through an online platform which can be a
                Website or Mobile App. Buyers visit our eCommerce platform to
                purchase products according to their needs.
              </p> */}
            </div>

            <div className="my-10 grid grid-cols-5 border shadow-allside p-5 bg-white rounded-[5px]">
              <div className="col-span-1">
                <div className="flex items-center gap-3">
                  <div className="w-[24px] h-[24px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                    <MdiTag size={12} />
                  </div>
                  <h3 className="font-semibold text-[#3A4E5F] text-[16px]">
                    Tags
                  </h3>
                </div>
              </div>
              <div className="col-span-4">
                <div className="flex items-center gap-4 overflow-x-auto scrollbar-hidden">
                  {prevData?.advertisement_tag?.map(
                    (tag: any, index: number) => (
                      <div
                        key={index}
                        className="text-sub-theme bg-[#F2F4F8] cursor-pointer rounded-[6px] px-3 py-1 capitalize font-figtree text-[14px] font-semibold whitespace-nowrap overflow-x"
                      >
                        {tag?.name}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="section-gap">
              <h3 className="text-theme font-bold text-[30px] my-6">Video</h3>
              <div>
                <VideoPlayer
                  videoUrl={prevData?.video}
                  thumbnail={getYouTubeThumbnail(prevData?.video)}
                  autoPlayDelay={5000}
                  width="100%"
                  height="294px"
                  borderRadius="11px"
                />
              </div>
            </div>
          </div>
          {/* Sidebar */}
          <div className="col-span-1 md:pr-3 xl:pr-0">
            <div className="overflow-hidden my-12 md:my-10 pt-2 bg-[#F2F4F8] rounded-[14px] shadow-allside">
              <div className="px-3">
                <div className="px-0.5 xl:px-3 py-3 flex flex-row items-center justify-between">
                  <h3 className="text-theme font-bold text-[20px] cmd:text-[24px] lg:text-[26px] xl:text-[30px]">
                    Advertiser
                  </h3>
                  <div className="pl-4">
                    <SubHeading
                      className="font-semibold "
                      text={"Individual"}
                      backgroundColor={"#ffffff"}
                      textColor={"#6E6D6D"}
                    />
                  </div>
                </div>
                <div className="p-2">
                  <div className="flex flex-row items-center justify-center gap-5">
                    <div className="w-[80px] h-[80px] rounded-full bg-[#F2F4F8]">
                      <img
                        className="w-full h-full object-cover rounded-full"
                        src="/images/person.png"
                        alt="user"
                      />
                      <div className="text-green-500 text-[8px] flex items-center text-nowrap mt-2">
                        <div className="min-w-[8px] min-h-[8px] bg-[#51B27E] rounded-full relative right-1"></div>{" "}
                        User is Online now!
                      </div>
                    </div>
                    <div className="flex flex-col ">
                      <h3 className="text-theme font-figtree font-bold text-base cmd:text-[18px]">
                        {prevData?.name}
                      </h3>
                      <div className="flex gap-x-0.5 mt- items-center">
                        <MaterialSymbolsKidStar color="#FFC56F" size={12} />
                        <MaterialSymbolsKidStar color="#FFC56F" size={12} />
                        <MaterialSymbolsKidStar color="#FFC56F" size={12} />
                        <MaterialSymbolsKidStar color="#FFC56F" size={12} />
                        <MaterialSymbolsKidStar size={12} />
                        <p className="text-sub-theme ml-1.5 text-xs">4.1</p>
                      </div>
                      <p className="text-sub-theme mt-3 font-medium text-[12px] leading-tight">
                        Member Since: 3 Years
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-3 mt-6">
                  <div className="flex items-center justify-center gap-3">
                    {icons
                      ?.filter(
                        (icon) =>
                          icon.component.type !== MdiEmailOutline && // Exclude MdiEmailOutline
                          prevData?.social_profile?.[icon.name] // Only include available profiles
                      )
                      ?.map((icon: any, index) => (
                        <a
                          key={index}
                          href={prevData?.social_profile?.[icon.name]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center border border-[#E6E6E6] hover:border-orange-400 rounded-full w-[34px] h-[34px]"
                          onMouseEnter={() => setHoveredIndex(index)}
                          onMouseLeave={() => setHoveredIndex(-1)}
                        >
                          {React.cloneElement(icon.component, {
                            color:
                              hoveredIndex === index ? "#FF6347" : icon?.color,
                          })}
                        </a>
                      ))}
                  </div>
                </div>
                <div className="py-3 px-2 cmd:px-3">
                  <Link
                    href={prevData?.website}
                    type="button"
                    className="w-full text-theme bg-white rounded-md px-3 py-3 font-medium text-[14px] flex items-center justify-center gap-3"
                  >
                    <HugeiconsGlobe02 color="#3A4E5F" size={22} />
                    <span>Visit My Website</span>
                  </Link>
                </div>
                <div className="py-3 px-2 cmd:px-3 mt-1">
                  <div className="flex items-center justify-start gap-3 xl:gap-5">
                    <div className="flex items-center justify-center  bg-white rounded-full min-w-[37px] min-h-[37px]">
                      <MaterialSymbolsLocationOnOutline
                        color="#3A4E5F"
                        size={22}
                      />
                    </div>
                    <p className="text-sub-theme text-xs cmd:text-[14px] xl:text-[16px] text-wrap capitalize leading-tight">
                      {prevData?.address}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white mt-2">
                <div className="flex flex-row items-center justify-between gap-3 px-4 py-1.5">
                  <div className="flex items-center gap-5">
                    <div className="flex items-center justify-center  bg-[#F2F4F8] rounded-full w-[36px] h-[36px]">
                      <MaterialSymbolsPhoneInTalkOutline
                        color="#3A4E5F"
                        size={18}
                      />
                    </div>
                    <p className="text-sub-theme font-medium text-[16px]">
                      +91 {prevData?.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="flex items-center justify-center  bg-theme rounded-[5px] w-[28px] h-[28px]"
                  >
                    <MaterialSymbolsVisibilityOutline
                      color="#ffffff"
                      size={20}
                    />
                  </button>
                </div>
              </div>
              <div className="py-3 px-5 mt-5">
                <div className="flex gap-2  justify-center items-center mb-1">
                  <button className="bg-theme-orange  px-4 py-2 text-center text-[15px] rounded-lg flex flex-row gap-2 justify-center items-center w-1/2">
                    <HugeiconsMessageMultiple01 color="white" size={20} />{" "}
                    <span className="text-white tracking-wide">Chat</span>
                  </button>
                  <button className="border bg-theme px-4 py-2 text-center text-[15px] rounded-lg flex flex-row gap-2 justify-center items-center w-1/2">
                    <FluentMailRead24Regular color="white" size={20} />
                    <span className="text-white tracking-wide">Message</span>
                  </button>
                </div>
              </div>
              <div className="py-3 cxs:px-5">
                <div className="flex gap-2 w-full ">
                  <button className="w-full px-1 cxs:px-0 text-center font-medium text-[15px] rounded-lg flex flex-row gap-2 justify-center items-center overflow-hidden bg-white">
                    <LogosWhatsappIcon size={31} />

                    <span className="text-[#3A4E5F] ml-1 my-3 text-sm sm:text-base">
                      Chat Via WhatsApp
                    </span>
                  </button>
                </div>
              </div>
              <div className="py-3 px-1 cxs:px-5">
                <div className="flex gap-1 xs:gap-2 w-full justify-between cxs:justify-around ">
                  <div className="w-[32px] h-[32px] flex justify-center items-center rounded-full border border-sub-theme">
                    <MaterialSymbolsFavoriteOutline color="#3A4E5F" size={20} />
                  </div>
                  <div className="w-[32px] h-[32px] flex justify-center items-center rounded-full border border-sub-theme">
                    <IoShareSocialOutline
                      color="#3A4E5F"
                      className="text-[17px] font-extrabold"
                    />
                  </div>
                  <div className="w-[32px] h-[32px] flex justify-center items-center rounded-full border border-sub-theme">
                    <MdiPrinterOutline color="#3A4E5F" size={20} />
                  </div>
                  <div className="w-[32px] h-[32px] flex justify-center items-center rounded-full border border-sub-theme">
                    <BxErrorAlt color="#3A4E5F" size={20} />
                  </div>
                </div>
              </div>
              <div className="mt-3 px-2 py-2.5 text-center bg-theme text-[12px] vxs:text-sm cxs:text-base flex justify-center items-center font-figtree text-white">
                See All Ads by {prevData?.name}
              </div>
            </div>
          </div>
        </div>

        {/* Description 2 */}
        <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-12 mx-4 md:mx-0">
          {/* Description */}
          <div className="md:col-span-2 col-span-1 p-3 ">
            {/* <MapComponent address={address} /> */}
            <GoogleMapsEmbed
              apiKey={apiKey}
              height={439}
              width="100%"
              mode="place"
              q={`${address.street}, ${address.city} ,${address.state}, ${address.zipcode}`}
            />
          </div>
          {/* Sidebar */}
          <div className="col-span-1">
            <h3 className="text-theme font-bold text-[30px] mb-5">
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
                formattedOpeningHours.map((openingHour: any, index: number) => (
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
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdPreview;
