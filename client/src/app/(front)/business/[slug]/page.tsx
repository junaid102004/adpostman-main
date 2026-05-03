"use client";

import React, { useState, useCallback, useEffect, useMemo } from "react";
import { GoogleMapsEmbed } from "@next/third-parties/google";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useParams, useRouter } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import VideoPlayer from "@/components/common/VideoPlayer";
import GreyButton from "@/components/common/GreyButton";
import {
  ArrowLeftButton,
  ArrowRightButton,
} from "@/components/common/ArrowLeftButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import TagsListButton from "@/components/common/TagsListButton";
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
  MaterialSymbolsKidStar,
  MdiCircle,
  HugeiconsGlobe02,
  LogosWhatsappIcon,
  FluentMailRead24Regular,
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
  IconamoonLike,
  MdiPrinterOutline,
  BxErrorAlt,
  MaterialSymbolsPhoneInTalk,
  MaterialSymbolsMailSharp,
  MaterialSymbolsLocationOn,
} from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import { Ad, Business } from "@/interfaces/common.interface";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";
import SponsoredBusiness from "@/components/common/SponsoredBusiness";
import moment from "moment";
import SimilarFeatureBusinessCard from "@/components/common/SimilarBusiness";
import FeatureAdsByUserCard from "@/components/common/AllAds";
import Link from "next/link";
import ReviewsSection from "@/components/common/ReviewsSection";
import BusinessTags from "@/components/common/BusinessTags";
import { useAppSelector } from "@/lib/hooks";
import AxiosHelper from "@/helper/AxiosHelper";

SwiperCore.use([Navigation, Pagination]);

const page = () => {
  const { user, isLogin } = useAppSelector((store) => store?.user);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [categoryId, setCategoryId] = useState(false);
  const pageSize = 12;
  const { slug } = useParams();

  const allIcons = [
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

  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [userAds, setUserAds] = useState<Ad[]>([]);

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
  const {
    data: allAdsData,
    error: allAdsDataError,
    loading: allAdsDataLoading,
  } = useFetchApiData<any>({
    url: `advertisement-datatable`,
    params: { userId: user?._id },
  });
  const router = useRouter();
  const [ownerId, setOwnerId] = useState<string | undefined>(undefined);
  const [imageError, setImageError] = useState(false);
  const whatsappNumber = businessData?.whatsapp; // Get the number from backend
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const [ip, setIp] = useState("");

  useEffect(() => {
    const fetchIP = async () => {
      try {
        const res = await fetch("https://api64.ipify.org?format=json");
        const data = await res.json();
        setIp(data.ip);
      } catch (error) {
        console.error("Error fetching IP address:", error);
      }
    };

    fetchIP();
  }, [ip]);
  useEffect(() => {
    setCategoryId(businessData?.category_id?._id);
  });
  useEffect(() => {
    console.log("catgeory_id", categoryId);
  }, [categoryId]);
  useEffect(() => {
    if (businessData?.owner_id?._id) {
      setOwnerId(businessData.owner_id._id);
    }
  }, [businessData]);
  /* Function to convert 24-hour time to 12-hour AM/PM format */
  const convertTo12HourFormat = (time: string | undefined) => {
    if (!time) return ""; // Handle missing values
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12; // Convert to 12-hour format
    return `${formattedHours}:${minutes.toString().padStart(2, "0")} ${period}`;
  };
  const {
    data: adsData,
    loading: adsLoading,
    error: adsError,
  } = useFetchApiData<any>({
    url: ownerId
      ? `advertisement-datatable/${ownerId}?limit=${pageSize}&pageNo=${currentPage}`
      : undefined,
    params: { userId: user?._id },
  });
  useEffect(() => {
    console.log("isLogin state:", isLogin);
    console.log("Current IP:", ip);
  
    const sendViewCount = async () => {
      if (!isLogin) {
        console.log("Redirecting to login... (isLogin is false)");
        return router.push("/login");
      }
  
      // Ensure all required values are available
      if (!ip || !businessData?._id || !user?._id) {
        console.log("Skipping API call due to missing data:", { ip, businessData, user });
        return;
      }
  
      try {
        const { data } = await AxiosHelper.postData(`viewCount/`, {
          referenceId: businessData?._id,
          type: "business",
          ipAddress: ip,
          userId: user?._id,
        });
  
        console.log("View count response:", data);
      } catch (error) {
        console.error("Error updating view count:", error);
      }
    };
  
    if (ip) sendViewCount(); // ✅ Only call when IP is available
  }, [isLogin, ip, businessData?._id, user?._id, router]);
   

  const loadMoreAds = async () => {
    if (!loadingMore && adsData.totalPages > currentPage) {
      setLoadingMore(true);
      // Append new data while keeping the old data
      setUserAds((prevAds: any) => {
        return [...prevAds];
      });
      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };

  useEffect(() => {
    if (adsData && adsData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setUserAds(adsData.record.slice(0, pageSize));
      } else {
        // Append new data for subsequent pages
        setUserAds((prevAds: any) => [...prevAds, ...adsData.record]);
      }
    }
  }, [adsData]);

  const apiKey = "AIzaSyDOtPPlkcFthnWLYlcXCIfDakO3tM-GHPY";

  const {
    data: similarBusinessData,
    error: similarBusinessError,
    loading: similarBusinessLoading,
  } = useFetchApiData<any>({
    url: `business-datatable/${categoryId}?userId=${user?._id}`,
  });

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
    const foundDay = businessData?.opening_hours?.find(
      (openingHour: any) => openingHour.day === day
    );

    return foundDay || { day, open: "00:00", close: "00:00" }; // Default to Closed if not found
  });

  // Check if all days are closed
  const isAlwaysOpen = formattedOpeningHours.every(
    (day) => day.open === "00:00" && day.close === "00:00"
  );
  const getYouTubeThumbnail = (url?: string) => {
    if (!url) return "/images/default_thumbnail.jpg"; // Return default thumbnail if URL is missing

    const match = url.match(
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    );
    return match
      ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
      : "/images/default_thumbnail.jpg";
  };

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.business2} />

      <div className="custom-container mx-auto">
        {/* Heading */}

        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-3 md:mb-6">
            Business <span className="text-theme-orange">Profile</span>
          </h3>
          <p className="font-medium mb-14 text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. 
          </p>
        </div>

        {/* Banner */}
        {businessLoading ? (
          <>
            <div className="text-center">Business Loading...</div>
          </>
        ) : businessError ? (
          <>{businessError}</>
        ) : (
          businessData?.logo && (
            <>
              <div className="grid grid-cols-1 items-center bd-cover justify-center px-0.5 mb-5">
                <div className="col-span-1  w-full xxs:h-[200px] md:h-[512px] object-contain">
                  {!businessData?.banner || imageError ? (
                    <div className="w-full h-full bg-gray-100 rounded-[17px]"></div>
                  ) : (
                    <img
                      className="w-full h-full rounded-[17px]"
                      src={businessData?.banner}
                      alt=""
                    />
                  )}
                </div>
                <div className="col-span-4 grid cxs:4 xxs:grid-cols-4 gap-5  cxs:px-9 relative">
                  <div className="xxs:hidden cxs:block px-5 col-span-1 relative">
                    <div className="bg-white shadow-allsideThick lg:w-[160px] w-[120px] h-[120px]  lg:h-[160px] cmd:w-[140px] cmd:h-[140px] rounded-full flex flex-col items-center justify-center absolute top-0 left-4 -translate-y-20">
                      <img
                        className="w-full h-full object-contain rounded-full"
                        src={businessData?.logo}
                        alt="User Avatar"
                        onError={() => setImageError(true)}
                        style={{
                          display:
                            imageError || !businessData?.logo
                              ? "none"
                              : "block",
                        }}
                      />
                      {/* Show gray skeleton if image is missing or failed to load */}
                      {(!businessData?.logo || imageError) && (
                        <div className="h-full w-full bg-gray-100 rounded-full"></div>
                      )}
                      {/* 
                <p className="pl-6 cxs:flex items-center text-green-500 text-[12px] xxs:mt-2 font-lexend whitespace-nowrap gap-1">
                  <MdiCircle size={12} />
                  <span>User is Online now!</span>
                </p> */}
                    </div>
                  </div>

                  <div className="col-span-1"></div>
                  <div className="xxs:pl-0 md:pl-5 col-span-4 md:flex md:flex-row xxs:flex-col flex flex-wrap justify-between lg:items-center xxs:items-start md:items-start">
                    <div className="cxs:hidden xxs:block px-5 col-span-1 mb-3 md:mb-[90px] relative">
                      <div className="max-w-[190px]  shadow-allsideThick   w-full h-[190px] xxs:w-[90px] xxs:h-[90px] rounded-full flex flex-row items-center justify-between absolute left-[2rem] top-[17px] sm:top-[65px] -translate-y-20">
                        <img
                          className="w-full h-full object-contain rounded-full"
                          src={businessData?.logo}
                          alt="User Avatar"
                          onError={() => setImageError(true)}
                          style={{
                            display:
                              imageError || !businessData?.logo
                                ? "none"
                                : "block",
                          }}
                        />
                        {/* Show gray skeleton if image is missing or failed to load */}
                        {(!businessData?.logo || imageError) && (
                          <div className="h-full w-full bg-gray-100 rounded-full"></div>
                        )}
                        {/* <p className="xs:pl-[40px] pl-[25px] text-green-500 xxs:text-[12px] lg:text-[14px] whitespace-nowrap mt-2 mb-8 flex items-center gap-1">
                          <MdiCircle size={16} />
                          User is Online now!
                        </p> */}
                      </div>
                    </div>

                    <div className="xxs:pl-4 cxs:pl-[50px] md:pl-0">
                      <h3 className="font-extrabold md:mt-[60px] mt-6 md:mt-0 text-theme font-figtree text-[40px]">
                        {businessData?.business_name}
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
                        <div className="flex lg:flex-row xxs:flex-row flex-wrap gap-3 w-full">
                          <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-[16px]">
                            <div className="w-[35px] h-[35px] bg-[#F2F4F8] text-sub-theme rounded-full flex items-center justify-center">
                              <IconamoonLike size={16} />
                            </div>
                            {businessData?.likes?.length} Likes
                          </div>
                          <div className="flex flex-row gap-2 items-center justify-center text-sub-theme font-medium text-[16px]">
                            <div className="w-[35px] h-[35px] bg-[#F2F4F8] text-sub-theme rounded-full flex items-center justify-center">
                              <MaterialSymbolsVisibilityOutline size={16} />
                            </div>
                            {businessData?.views} Views
                          </div>
                        </div>

                        <div className="flex md:mt-2 lg:mt-0 lg:flex-row xxs:flex-row md:mb-3 lg:mb-0 md:gap-4 items-center justify-center font-lexend font-normal text-sub-theme text-[16px] w-full">
                          <div className="w-[35px] h-[35px] lg:whitespace-nowrap bg-[#F2F4F8] text-theme rounded-full flex items-center justify-center">
                            <MaterialSymbolsLocationOnOutline size={16} />
                          </div>
                          <span className="">
                            {businessData?.city?.name ||
                              "Location not specified"}
                            {businessData?.state?.name
                              ? `, ${businessData.state.name}`
                              : ""}
                            {businessData?.country?.name
                              ? `, ${businessData.country.name}`
                              : ""}
                          </span>
                        </div>
                      </div>
                      <div className="w-full mt-2">
                        <div className="flex flex-row font-lexend font-medium items-center justify-end flex-wrap gap-2 lg:gap-3 ">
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
                          {businessData?.createdAt
                            ? moment(businessData.createdAt).fromNow(true) // e.g., "3 years"
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )
        )}
        <div className="px-2 flex xxs:flex-wrap flex-col  ">
          <div className="px-2 flex xxs:flex-wrap flex-row xxs:gap-5 items-center sm:items-end xxs:justify-center sm:justify-between ">
            <div className="">
              <h2 className="text-center   font-lexend font-normal lg:mt-[40px] xxs:[30px] text-[15px] text-theme mb-3">
                share this business on
              </h2>
              <div className="flex flex-wrap gap-4 items-center justify-center border shadow-allside py-3 px-7 bg-white rounded-[5px]">
                {allIcons.map((icon, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center border border-[#E6E6E6] hover:border-orange-400 rounded-full w-[39px] h-[39px]"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(-1)}
                  >
                    {/* Change color based on hovered index */}
                    {React.cloneElement(icon.component, {
                      color: hoveredIndex === index ? "#FF6347" : icon.color,
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-row gap-4 items-center justify-around border shadow-allside py-3 px-7 bg-white rounded-[5px]">
              <div className="flex items-center justify-center border border-[#DFDFDF] text-theme  rounded-full w-[39px] h-[39px]">
                <MaterialSymbolsFavoriteOutline size={18} />
              </div>
              <div className="flex items-center justify-center border border-[#DFDFDF] rounded-full w-[39px] h-[39px]">
                <BxErrorAlt size={18} />
              </div>
              <div className="flex items-center justify-center border border-[#DFDFDF]  rounded-full w-[39px] h-[39px]">
                <MdiPrinterOutline size={18} />
              </div>
            </div>
          </div>{" "}
        </div>

        {/* Brand Story */}
        <div className="grid md:grid-cols-3 xxs:grid-cols-1  gap-2 mt-8 ">
          <div className="xxs:hidden md:block col-span-1 xxs:mt-4 md:mt-0 p-3">
            <VideoPlayer
              videoUrl={businessData?.video}
              thumbnail={getYouTubeThumbnail(businessData?.video)}
              autoPlayDelay={5000}
              width="100%"
              height="294px"
              borderRadius="11px"
            />
          </div>
          <div className="col-span-2 p-3">
            <div className="flex flex-row flex-wrap items-center justify-between mb-4">
              <h3 className="text-theme pl-5 font-bold text-[22px]">
                Brand Story
              </h3>
              <div className="text-theme text-[13px] font-medium p-2 bg-[#F2F4F8]">
                <span>Business Id: {businessData?.uniqueId}</span>
              </div>
            </div>
            <div className="my-6 px-4 sm:px-6">
              <p
                className="text-[#6F6D6D] md:text-[15px] xxs:text-[15px] font-medium leading-relaxed"
                dangerouslySetInnerHTML={{ __html: businessData?.story || "" }}
              />
            </div>

            <div className="md:hidden mt-4 col-span-1 p-3">
              <VideoPlayer
                videoUrl={businessData?.video}
                thumbnail="/images/video_tumb.png"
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
                {businessData?.business_specialties &&
                businessData.business_specialties.length > 0 ? (
                  businessData.business_specialties.map(
                    (specialty: any, index: number) => (
                      <div
                        key={index}
                        className="col-span-1 flex flex-row flex-wrap justify-start items-center gap-2"
                      >
                        <span className="w-[12px] h-[12px] rounded-full bg-theme"></span>
                        <span className="text-[15px] font-medium">
                          {specialty ? specialty : "No specialties"}
                        </span>
                      </div>
                    )
                  )
                ) : (
                  <div className="col-span-1 text-[15px] font-medium text-gray-500">
                    No specialties available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Tags */}
        <div className="mx-4 section-gap flex items-center grid grid-cols-5 border shadow-allside xxs:p-3 md:p-3 gap-2  bg-white rounded-[5px]">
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
                <BusinessTags tags={businessData?.business_tag} />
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
                500: {
                  slidesPerView: 2, // 2 images for small (xs to md) devices
                },
                768: {
                  slidesPerView: 3, // 3 images for medium (md) to large (lg) devices
                },
                1160: {
                  slidesPerView: 4, // 3 images for medium (md) to large (lg) devices
                },
              }}
            >
              {businessData?.gallery?.map((image: any, index: number) => (
                <SwiperSlide>
                  <div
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
                <a
                  href={whatsappNumber ? whatsappLink : "#"} // Only allow redirection if number exists
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[310px] border border-gray-300 border-solid text-center font-bold font-lexend md:text-[15px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-start md:items-center overflow-hidden md:flex-nowrap"
                >
                  <span className="bg-[#F2F4F8] h-full flex items-center px-3">
                    <LogosWhatsappIcon />
                  </span>
                  <span className="text-theme font-lexend font-normal xxs:px-2 md:px-4 py-2 md:whitespace-nowrap">
                    Chat Via WhatsApp
                  </span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 justify-end items-center">
              <div className="flex flex-row w-full md:justify-end items-center gap-3 md:mb-6 xxs:mb-3">
                {/* <HugeiconsGlobe02 color="#3A4E5F" size={24} /> */}
                {!businessData?.website ? null : (
                  <Link
                    href={businessData.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#3A4E5F] hover:underline"
                  >
                    <HugeiconsGlobe02 color="#3A4E5F" size={22} />
                    <span>Visit My Website</span>
                  </Link>
                )}
              </div>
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
                  {businessData?.phone}
                </span>
              </div>
              <div className="flex flex-row flex-wrap gap-3">
                <MaterialSymbolsMailSharp color="#FF8267" size={24} />
                <span className="text-[#7C7979] font-lexend text-[16px]">
                  {businessData?.email}
                </span>
              </div>
              <div className="flex flex-row  gap-3">
                <MaterialSymbolsLocationOn color="#FF8267" size={24} />
                <span className="text-[#7C7979] font-lexend text-[16px]">
                  {`${businessData?.city?.name || "Location not specified"}${
                    businessData?.state?.name
                      ? `, ${businessData?.state.name}`
                      : ""
                  }${
                    businessData?.country?.name
                      ? `, ${businessData?.country.name}`
                      : ""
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
              {/* Show "Always Open" only if there are no business hours or all are closed */}
              {(businessData?.opening_hours.length === 0 || isAlwaysOpen) && (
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

        {/* Similar Business*/}
        <div className="section-gap relative">
          <div className="mb-2 px-3 xl:px-0 flex items-center flex-row justify-between relative">
            <div className="text-start md:text-[24px] xxs:text-[20px] font-bold font-figtree font-extrabold text-theme">
              Similar Business
            </div>
            <div className="flex gap-2">
              <div className="custom-prev-suggested">
                <ArrowLeftButton />
              </div>
              <div className="custom-next-suggested">
                <ArrowRightButton />
              </div>
            </div>
          </div>
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              navigation={{
                prevEl: ".custom-prev-suggested",
                nextEl: ".custom-next-suggested",
              }}
              loop={true}
              breakpoints={{
                550: {
                  slidesPerView: 2, // Show 2 items per slide
                },
                768: {
                  slidesPerView: 3, // Show 3 items per slide
                },
                1280: {
                  spaceBetween: 25,
                  slidesPerView: 4, // Show 4 items per slide
                },
              }}
            >
              {/* Wrapper around FeatureBusinessCards to control sizing */}
              <div className="flex justify-between gap-4">
                {similarBusinessData?.record?.map(
                  (business: any, index: number) => (
                    <SwiperSlide key={index} className="py-5 px-3 xl:px-0 ">
                      {" "}
                      <SimilarFeatureBusinessCard businesses={business} />
                    </SwiperSlide>
                  )
                )}
              </div>
            </Swiper>
          </div>
        </div>

        {/* Description 3 */}
        <div className="section-gap xxs:px-4 md:px-0 grid md:grid-cols-3 grid-cols-1 gap-4">
          <div className="col-span-2 flex flex-row items-center justify-between">
            <p className="md:pl-3  text-theme xxs:font-bold font-figtree lg:font-bold xxs:text-[20px] md:text-[25px]">
              All Ads by {businessData?.name}
            </p>
            <p className="text-theme flex justify-center items-center font-medium font-figtree text-[16px]">
              Showing {userAds?.length} Ads
            </p>
          </div>
          {/* <div className=" sm:w-1/2 md:w-auto rounded-[12px]">
            <div className="mt-4 lg:w-[310px]  xl:w-[360px] cxs:w-[200px] border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-4">
              Featured Business
            </div>
          </div> */}
        </div>

        {/* Short description */}
        <div className="md:pl-3  grid md:grid-cols-3 grid-cols-1 gap-4 mt-12 mx-4 md:mx-0">
          {/* Description */}
          <div className="md:col-span-2 col-span-1">
            {/* <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3  gap-x-3 gap-y-9"> */}
            {/* {loading ? (
                <>
                  {[...Array(9)].map((_, i) => (
                    <LoadingPlaceholder key={i} />
                  ))}
                </>
              ) : (
                ads?.map((ad, index) => <FeatureAdCard ad={ad} key={index} />)
              )} */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {userAds?.length > 0 && (
                <FeatureAdCard
                  multipleAd={true}
                  adsList={userAds}
                  // key={index}
                />
              )}
            </div>

            {/* <FeatureAdsByUserCard /> */}
            <div className="mt-6 col-span-4 justify-center">
              {adsData?.totalPages > currentPage && (
                <div className="text-center mt-5 mb-20">
                  <GreyButton
                    onClick={loadMoreAds}
                    text={loadingMore ? "Loading..." : "More Ads"}
                  />
                </div>
              )}
            </div>

            {/* Review Section */}
            <ReviewsSection
              reference_type="Business"
              reference_id={businessData?._id}
            />
            {/*  */}
          </div>
          {/* Sidebar */}
          <div className="col-span-1">
            <div className="w-full flex justify-center">
              <div className="border flex justify-center border-theme text-theme border-solid px-4 py-2 text-center font-bold font-figtree w-[285px] h-[48px] text-[18px] rounded-lg mb-1">
                Featured Business
              </div>
            </div>
            {/* <div className="flex flex-col sm:max-w-[300px] cmd:max-w-[300px] lg:max-w-[375px]  sm:flex-row md:flex-col w-full gap-2"> */}
            {/* Po
              {/* SponsoredAds */}
            {/* <div className="flex-shrink-0 w-full sm:w-[325px] md:w-full lg:w-full pr-3">
                <SponsoredAds />
              </div> */}
            <SponsoredBusiness businesses={[]} />
            {/* Post Ads */}

            <div className="max-w-full md:w-[300px]  lg:mt-[45px]  lg:w-[375px]  w-full gap-4 md:gap-0 flex flex-col sm:flex-row md:block  pr-3">
              <div className="md:mt-6 xxs:mt-5 sm:mt-0 sm:mr-3 md:w-full xl:mr-0 rounded-[12px] lg:w-full sm:w-1/2 md:w-auto xxs:mb-5 md:mb-4  pr-3">
                <img
                  src="/images/adPoster.png"
                  alt="adPoster"
                  className="w-full h-auto" /* Ensure the image scales properly */
                />
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full sm:w-[400px] md:w-full  ">
                  <div className="w-full justify-center flex">
                    <div className="border flex justify-center border-theme text-theme border-solid px-4 py-2 text-center font-bold font-figtree w-[285px] h-[48px] text-[18px] rounded-lg mb-1">
                      Featured ads
                    </div>
                  </div>
                  <FeatureAdCard />
                </div>
              </div>
            </div>
            {/* </div> */}

            {/*  */}

            {/* Popular Articles */}

            <div className="max-w-full md:w-[300px]  lg:mt-[45px]  lg:w-[375px]  w-full gap-4 md:gap-0 flex flex-col sm:flex-row md:block  pr-3">
              {/* Section */}
              <div className="bg-theme-light-blue  lg:w-full px-5 py-8 rounded-[12px] xxs:mt-6 sm:mt-5 md:mt-12 w-full sm:w-1/2 md:w-auto  pr-3">
                <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-5">
                  Ad Tags
                </div>
                <div className="relative w-full  flex items-center bg-white font-figtree text-[18px] rounded-lg px-3 mb-10   pr-3">
                  <RivetIconsMagnifyingGlass />
                  <input
                    type="text"
                    // value={inputValue}
                    // onChange={handleInputChange}
                    className="w-full py-2 px-4  text-gray-700 rounded-lg outline-none"
                    placeholder="Search Tags"
                  />
                </div>

                {allAdsData?.record?.length > 0 &&
                  allAdsData.record.map((ads: any, index: number) =>
                    ads.advertisement_tag?.length > 0 ? (
                      <TagsListButton
                        key={index}
                        tags={ads.advertisement_tag}
                      />
                    ) : null
                  )}
              </div>

              {/* End Section */}
              <div className="md:mt-6 xxs:mt-5  sm:mr-3 md:mr-0 xl:mr-0 rounded-[12px] lg:w-full sm:w-1/2 md:w-auto xxs:mb-5 md:mb-4 ">
                <img
                  src="/images/adPoster.png"
                  alt="adPoster"
                  className="w-full"
                />
              </div>
            </div>
            {/*  */}

            {/* Promote Ad */}
            <div className=" cxs:hidden md:block  mt-5 lg:mt-[45px]  md:pr-3">
              <div className="uppercase h-[450px] lg:w-full bg-theme-orange p-6 lg:text-[40px] xxs:text-[30px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12">
                Promote Your Ad
              </div>
              {/*  */}
              {/* Promote Business */}
              <div className="uppercase h-[450px] lg:w-full bg-theme p-6  lg:text-[40px] xxs:text-[30px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12 ">
                Promote Your Business
              </div>
            </div>

            <div className="hidden cxs:flex md:hidden flex-col pl-2 cxs:flex-row gap-3 mt-5 lg:mt-[45px]">
              <div className="uppercase w-[50%] h-[400px] bg-theme-orange p-6 md:text-[30px] cxs:text-[20px] font-bold rounded-[12px] text-white whitespace-nowrap text-wrap break-words flex items-center justify-center text-center mb-12  pr-3">
                Promote Your Ad
              </div>
              <div className="uppercase whitespace-nowrap w-[50%] h-[400px] bg-theme p-6 md:text-[30px] cxs:text-[20px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12 pr-3">
                Promote Your Business
              </div>
            </div>
            {/*  */}
          </div>
        </div>

        <div className="">
          {/* Advertise Your Business */}
          <div className="mb-[55px] mt-10 sm:px-5">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>
          {/* <FeaturedAdsCardSlider/> */}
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
