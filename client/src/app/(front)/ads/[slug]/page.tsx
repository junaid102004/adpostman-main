"use client";

import React, { useEffect, useState } from "react";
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
import LoadingPlaceholder from "@/components/common/LoadingPlaceholder";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import { Business } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";
import moment from "moment";
import Link from "next/link";
import SimilarAds from "@/components/common/SimilarAds";
import ReviewsSection from "@/components/common/ReviewsSection";
import { useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import BusinessTags from "@/components/common/BusinessTags";
SwiperCore.use([Navigation, Pagination]);

const page = () => {
  const router = useRouter();
  const { user, isLogin } = useAppSelector((store) => store?.user);
  const [like, setLike] = useState<any>();

  const { slug } = useParams();
  const [inputValue, setInputValue] = useState<string>("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const [loading, setLoading] = useState(true);
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [category_id, setCategoryId] = useState<any>([]);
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
  const {
    data: adsData,
    loading: adsLoading,
    error: adsError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable/${category_id}`,
    params: {
      orderBy: "createdAt",
      orderDirection: "-1",
      userId: user?._id,
    },
  });

  const {
    data: advertisementData,
    error: advertisementError,
    loading: advertisementLoading,
  } = useFetchApiData<any>({
    url: `getAdvertisemente/${slug}`,
  });

  useEffect(() => {
    if (advertisementData?.category_id?._id) {
      setCategoryId(advertisementData?.category_id?._id);
    }
  }, [advertisementData]);

  const convertTo12HourFormat = (time: string | undefined) => {
    if (!time) return ""; // Handle missing values
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12; // Convert to 12-hour format
    return `${formattedHours}:${minutes.toString().padStart(2, "0")} ${period}`;
  };

  const address = {
    street: "Solanki Dairy, Shikargarh",
    city: "Jodhpur",
    state: "Rajasthan",
    zipcode: "342001",
  };

  const apiKey = "AIzaSyDOtPPlkcFthnWLYlcXCIfDakO3tM-GHPY";
  const handalLike = async () => {
    setLoading(true);
    try {
      if (!isLogin) {
        toast.error("First Login");
        setLoading(false);
        return router.push("login");
      }
      const { data } = await AxiosHelper.postData(
        `advertisementsocialAction/`,
        { userId: user?._id }
      );
      if (data?.status) {
        setLoading(false);
        setLike(data?.data == 1 ? true : false);
      } else {
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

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
  // Ensure all days exist, defaulting to "Closed" if missing
  const formattedOpeningHours = allDays.map((day) => {
    const foundDay = advertisementData?.opening_hours?.find(
      (openingHour: any) => openingHour.day === day
    );

    return foundDay || { day, open: "00:00", close: "00:00" }; // Default to Closed if not found
  });
  useEffect(() => {
  
    const sendViewCount = async () => {
      if (!isLogin) {
        console.log("Redirecting to login... (isLogin is false)");
        return router.push("/login");
      }
  
      // Ensure all required values are available
      if (!ip || !advertisementData?._id || !user?._id) {
        console.log("Skipping API call due to missing data:", { ip, advertisementData, user });
        return;
      }
  
      try {
        const { data } = await AxiosHelper.postData(`viewCount/`, {
          referenceId: advertisementData?._id,
          type: "advertisement",
          ipAddress: ip,
          userId: user?._id,
        });
  
      } catch (error) {
        console.error("Error updating view count:", error);
      }
    };
  
    if (ip) sendViewCount(); // ✅ Only call when IP is available
  }, [isLogin, ip, advertisementData?._id, user?._id, router]);
   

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
      <CommonBanner pageAPI={pageAPI.ads2} />

      <div className="custom-container mx-auto">
        {/* Heading */}
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            {advertisementData?.title}
          </h3>
          <div className="flex flex-row items-center justify-center flex-wrap gap-3">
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
        </div>
        {/* Banner */}
        <div className="grid grid-cols-1 items-center justify-center lg:mt-[55px]  mb-5 px-3 xl:px-0">
          <div className="flex flex-row items-center justify-between flex-wrap gap-3 w-full">
            <div className="flex items-center justify-center border border-[#5162FF] px-4 py-1 rounded-[8px] text-[#5162FF] font-medium text-sm md:text-[16px]">
              Services
            </div>
            <div className="flex items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              Ad ID : {advertisementData?.uniqueId}
            </div>
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MaterialSymbolsLocationOnOutline size={16} />
              </div>
              {advertisementData?.city?.name || "Location not specified"}
              {advertisementData?.state?.name
                ? `, ${advertisementData.state.name}`
                : ""}
              {advertisementData?.country?.name
                ? `, ${advertisementData.country.name}`
                : ""}
            </div>
          </div>
          <div className="mt-5">
            <ImageSlider2 images={advertisementData?.image} />
          </div>

          <div className="flex flex-row items-center justify-between flex-wrap gap-3 w-full mt-2">
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MaterialSymbolsNestClockFarsightAnalogOutline size={22} />
              </div>
              June 25, 2022 | 9:30 AM
            </div>
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <IconamoonLike size={22} />
              </div>
              {advertisementData?.length || 0} Likes
            </div>
            <div className="flex flex-row gap-2 items-center justify-center text-[#6E6D6D] font-medium text-sm md:text-[16px]">
              <div className="w-[35px] h-[35px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                <MaterialSymbolsVisibilityOutline size={22} />
              </div>
              {advertisementData?.views} Views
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
              <div className="flex flex-row gap-2 items-center justify-center text-theme font-semibold text-[16px]">
                <RiPriceTag3Line color="#FF8267" size={16} />
                {advertisementData?.price
                  ? `$${advertisementData?.price} (${
                      advertisementData?.price_type === 1
                        ? "Fixed"
                        : advertisementData?.price_type === 0
                        ? "Percent"
                        : "N/A"
                    })`
                  : "Price not specified"}
              </div>
            </div>

            <div className="mt-5">
              <p
                className="text-[#6E6D6D] font-medium text-[16px] mb-2"
                dangerouslySetInnerHTML={{
                  __html: advertisementData?.description || "",
                }}
              ></p>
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
              <div className="text-sub-theme bg-white cursor-pointer rounded-[6px] px-3 py-1 capitalize font-figtree text-[14px] font-semibold whitespace-nowrap">
                <BusinessTags tags={advertisementData?.advertisement_tag} />
              </div>
            </div>
              </div>
            </div>

            <div className="section-gap">
              <h3 className="text-theme font-bold text-[30px] my-6">Video</h3>
              <div>
                <VideoPlayer
                  videoUrl={advertisementData?.video}
                  thumbnail={getYouTubeThumbnail(advertisementData?.video)}
                  autoPlayDelay={5000}
                  width="100%"
                  height="400px"
                  borderRadius="11px"
                />
              </div>
            </div>
          </div>
          {/* Sidebar */}
          <div className="col-span-1 md:pr-3 xl:pr-0">
            {/*  */}

            <div className="flex flex-row gap-4 items-center justify-around border shadow-allside p-5 bg-white rounded-[5px]">
              <div className="flex items-center justify-center border border-[#DFDFDF]  rounded-full w-[40px] h-[40px]">
                <MaterialSymbolsFavoriteOutline color="#3A4E5F" size={22} />
              </div>
              <div className="flex items-center justify-center border border-[#DFDFDF] rounded-full w-[40px] h-[40px]">
                <BxErrorAlt color="#3A4E5F" size={22} />
              </div>
              <div className="flex items-center justify-center border border-[#DFDFDF]  rounded-full w-[40px] h-[40px]">
                <MdiPrinterOutline color="#3A4E5F" size={22} />
              </div>
            </div>
            <div className="my-12 md:my-10 pt-2 pb-3 bg-[#F2F4F8] rounded-[14px] shadow-allside">
              <div className="px-3">
                <div className="px-0.5 xl:px-3 py-3 flex flex-row items-center justify-between">
                  <h3 className="text-theme font-bold text-[20px] cmd:text-[24px] lg:text-[26px] xl:text-[30px]">
                    Advertiser
                  </h3>
                  <SubHeading
                    className="font-semibold "
                    text={"Individual"}
                    backgroundColor={"#ffffff"}
                    textColor={"#6E6D6D"}
                  />
                </div>
                <div className="p-2">
                  <Link href={`/user/${advertisementData?.owner_id?._id}`}>
                    <div className="flex flex-row items-center justify-center gap-5">
                      <div className="w-[80px] h-[80px] rounded-full bg-[#F2F4F8]">
                        <img
                          className="w-full h-full object-cover rounded-full"
                          src={advertisementData?.owner_id?.profile}
                          alt="user"
                        />
                        <div className="text-green-500 text-[8px] flex items-center text-nowrap mt-2">
                          <div className="min-w-[8px] min-h-[8px] bg-[#51B27E] rounded-full relative right-1"></div>{" "}
                          User is Online now!
                        </div>
                      </div>
                      <div className="flex flex-col ">
                        <h3 className="text-theme font-figtree font-bold text-base cmd:text-[18px]">
                          {advertisementData?.name}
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
                          Member Since:{" "}
                          {advertisementData?.createdAt
                            ? moment(advertisementData.createdAt).fromNow(true) // e.g., "3 years"
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="p-3 mt-6">
                  <div className="flex items-center justify-center gap-3">
                    {icons
                      ?.filter(
                        (icon) =>
                          icon.component.type !== MdiEmailOutline && // Exclude MdiEmailOutline
                          advertisementData?.social_profile?.[icon.name] // Only include available profiles
                      )
                      ?.map((icon, index) => (
                        <Link
                          key={index}
                          href={advertisementData?.social_profile?.[icon.name]}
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
                        </Link>
                      ))}
                  </div>
                </div>
                <div className="py-3 px-2 cmd:px-3">
                  <button
                    type="button"
                    className="w-full text-theme bg-white rounded-md px-3 py-3 font-medium text-[14px] flex items-center justify-center gap-3"
                  >
                    {advertisementData?.website && (
                      <Link
                        href={advertisementData.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#3A4E5F] hover:underline"
                      >
                        <HugeiconsGlobe02 color="#3A4E5F" size={22} />
                        <span>Visit My Website</span>
                      </Link>
                    )}
                  </button>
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
                      {advertisementData?.address}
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
                      {advertisementData?.phone}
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
              <div className="py-3 px-5">
                <div className="flex gap-2  w-full ">
                  <button className="w-full text-center font-medium text-[15px] rounded-lg flex flex-row gap-2 justify-center items-center overflow-hidden bg-white">
                    <LogosWhatsappIcon size={31} />

                    <span className="text-[#3A4E5F] ml-1 my-3">
                      Chat Via WhatsApp
                    </span>
                  </button>
                </div>
              </div>
            </div>
            {/* Share this */}
            <div className="my-5">
              <h4 className="text-[#3A4E5F] font-medium text-[18px] mb-2.5 text-center">
                Share this ad on
              </h4>
              <div className="bg-white rounded-[10px] shadow-allside py-5 px-1">
                <div className="flex items-center justify-evenly">
                  {icons.map((icon, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center border border-[#E6E6E6] hover:border-orange-400 rounded-full w-[37px] h-[37px]"
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(-1)}
                    >
                      {/* Change color based on hovered index */}
                      {React.cloneElement(icon.component, {
                        color: hoveredIndex === index ? "#FF6347" : icon.color,
                        size: 17,
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Attachment */}
            <div className="my-12 md:my-12 bg-[#EBF0FA] rounded-[12px]  py-5 px-3">
              <h3 className="text-theme text-xl font-medium mb-2 text-center">
                Attachment
              </h3>
              <div className="flex flex-row  flex-wrap items-center justify-center gap-4 py-4">
                <div className="flex items-center justify-center  w-[60px] h-[60px]">
                  <img
                    className="w-full h-full object-contain"
                    src="/images/pdf_logo.png"
                    alt=""
                  />
                </div>
                <div className="flex items-center justify-center  w-[60px] h-[60px]">
                  <img
                    className="w-full h-full object-contain"
                    src="/images/file_logo.png"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description 2 */}
        <div>
          <div className="grid md:grid-cols-3 grid-cols-1 gap-4 md:px-3 xl:px-0 mx-4 md:mx-0">
            {/* Description */}
            <div className="md:col-span-2 col-span-1 md:pr-3">
              <h3 className="text-theme font-bold text-[30px] mb-8">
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
                Opening Hours
              </h3>
              {(advertisementData?.opening_hours.length === 0 ||
                isAlwaysOpen) && (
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
        <div className="section-gap  relative">
          <div className="mb-2 px-3 xl:px-0 flex items-center flex-row justify-between relative">
            <div className="text-start text-[30px] font-figtree font-extrabold  text-theme">
              Similar Ads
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

          <div className="relative  ">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              navigation={{
                prevEl: ".custom-prev-suggested",
                nextEl: ".custom-next-suggested",
              }}
              className=" flex"
              loop={true}
              breakpoints={{
                500: {
                  slidesPerView: 2, // Show 2 items per slide
                },
                768: {
                  slidesPerView: 3, // Show 2 items per slide
                },
                1280: {
                  spaceBetween: 10,
                  slidesPerView: 4, // Show 3 items per slide
                },
              }}
            >
              <div className="flex justify-between gap-4">
                {adsLoading ? (
                  <>
                    {[...Array(9)].map((_, i) => (
                      <LoadingPlaceholder key={i} />
                    ))}
                  </>
                ) : adsError ? (
                  <div className="error-message">
                    Error loading ads. Please try again later.
                  </div>
                ) : adsData?.record?.length > 0 ? ( // Check `allAds.length` instead of `allAds.record.length`
                  adsData?.record?.map(
                    (
                      ad: any,
                      index: any // Map over `allAds` directly
                    ) => (
                      <SwiperSlide key={index} className="py-5 px-3 xl:px-0 ">
                        <FeatureAdCard
                          multipleAd={true}
                          adsList={ad}
                          key={index}
                        />
                      </SwiperSlide>
                    )
                  )
                ) : (
                  <div className="no-ads-message">
                    No ads available at the moment.
                  </div>
                )}
              </div>
            </Swiper>
          </div>
        </div>

        {/* Description 3 */}
        <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-12 mx-4 md:mx-0">
          {/* Description */}
          <div className="md:col-span-2 col-span-1">
            <ReviewsSection
              reference_type="Advertisement"
              reference_id={advertisementData?._id}
            />
          </div>
          {/* Sidebar */}
          <div className="col-span-1 md:pr-3 xl:pr-0">
            <div className="flex flex-col sm:flex-row md:flex-col gap-y-7 sm:gap-y-0 gap-x-2">
              <div className="w-full sm:w-1/2 md:w-auto rounded-[12px]">
                <div className="border border-theme text-theme border-solid px-4 py-2 text-center font-bold font-figtree text-[18px] rounded-lg mb-1">
                  Featured Ads
                </div>
                <FeatureAdCard />
              </div>

              {/* Post Ads  */}
              <PostAd />
            </div>
            {/* ////////////////////// */}
            <div className="mt-10 rounded-[12px]">
              <div className="border mx-3 border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-4">
                Featured Business
              </div>
              {/* <FeatureBusinessCard
                businesses={featureBusinesses}
                slidesPerView={1}
                breakpoints={{
                  500: {
                    slidesPerView: 1,
                  },
                  768: {
                    slidesPerView: 1,
                  },
                  1024: {
                    slidesPerView: 1,
                  },
                }}
              /> */}
              <SponsoredBusiness businesses={[]} />
            </div>

            {/* Promote Ad */}
            <div className=" cxs:hidden md:block  mt-5  md:pr-1 md:pl-2">
              <div className="uppercase h-[450px] lg:max-w-[360px] bg-theme-orange p-6 lg:text-[40px] xxs:text-[30px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12">
                Promote Your Ad
              </div>
              {/*  */}
              {/* Promote Business */}
              <div className="uppercase h-[450px] lg:max-w-[360px] bg-theme p-6  lg:text-[40px] xxs:text-[30px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12 ">
                Promote Your Business
              </div>
            </div>

            <div className="hidden cxs:flex md:hidden flex-col cxs:flex-row gap-3 mt-5">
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
