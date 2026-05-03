"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import GreyButton from "@/components/common/GreyButton";
import OrangeButton from "@/components/common/OrangeButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import Sponsored from "@/components/common/Sponsored";
import PostAd from "@/components/common/PostAd";
import TagsListButton from "@/components/common/TagsListButton";
import SponsoredAds from "@/components/common/SponsoredAds";
import SponsoredBusiness from "@/components/common/SponsoredBusiness";
import SubHeading from "@/components/home/SubHeading";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";

import {
  MaterialSymbolsCalendarToday,
  Fa6BrandsFacebookF,
  Fa6BrandsYoutube,
  Fa6BrandsLinkedinIn,
  Fa6BrandsInstagram,
  Fa6BrandsXTwitter,
  MdiEmailOutline,
  MdiTag,
  HugeiconsMessageMultiple01,
  BiReply,
  MdiEmailArrowRightOutline,
  MdiArrowRightThin,
  MdiArrowLeftThin,
  MaterialSymbolsKidStar,
  MdiCircle,
  HugeiconsGlobe02,
  MaterialSymbolsPhoneInTalk,
  MaterialSymbolsMailSharp,
  MaterialSymbolsLocationOn,
  LogosWhatsappIcon,
  FluentMailRead24Regular,
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
  MaterialSymbolsNestClockFarsightAnalogOutline,
  MaterialSymbolsAttachFile,
} from "@/icons/MaterialSymbolsCalendarToday";
import { Business, Ad } from "@/interfaces/common.interface";
import { AxiosError } from "axios";

import FeatureAdCard from "@/components/common/FeatureAdCard";
import { Card } from "@/components/home/LatestBusiness";
import LoadingPlaceholder from "@/components/common/LoadingPlaceholder";
import { useEffect } from "react";
import AxiosHelper from "@/helper/AxiosHelper";
import { chunkData } from "@/helper/StringHelper";
import Thumbs from "@/icons/Thumbs";
import ThumbDown from "@/icons/ThumbDown";
import { FaRegThumbsUp, FaRegThumbsDown } from "react-icons/fa";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";
import FeatureAdsByUserCard from "@/components/common/AllAds";
import moment from "moment";
import Link from "next/link";
import { useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import ReviewsSection from "@/components/common/ReviewsSection";
const page = () => {
  const { user } = useAppSelector((store) => store?.user);
  const { slug } = useParams();
  const [loadingMore, setLoadingMore] = useState(false); // Track loading state for "Load More"
  // const [error, setError] = useState<string | null>(null); // Error state
  const [currentPage, setCurrentPage] = useState(1);
  const [ads, setAds] = useState<any>([]);
  const pageSize = 10;
  const {
    data: AllAdsByUserData,
    error: error,
    loading: Loading,
  } = useFetchApiData<any>({
    url: `advertisement-datatable/${slug}?limit=${pageSize}&pageNo=${currentPage}`,
    params: { userId: user?._id },
  });
  // console.log("AllAdsByUserData", AllAdsByUserData);
  // console.log("data by user",AllAdsByUserData)
  // console.log("Owner Names:", AllAdsByUserData?.record?.map(ad => ad?.owner_id?.name));
  const [inputValue, setInputValue] = useState<string>("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  // const [ads, setAds] = useState<Ad[]>([]);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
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
  const router = useRouter();
  const [adsData, setAdsData] = useState<any>([]);
  const {
    data: AlladsData,
    loading: AlladsDataLoading,
    error: AlladsDataError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable/?limit=12`,
    params: { userId: user?._id },
  });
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

  const loadMoreAds = async () => {
    if (!loadingMore && AllAdsByUserData.totalPages > currentPage) {
      setLoadingMore(true);

      // Fetch data for the next page (assuming this is part of blogData)
      // const nextPageData = blogData.record.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
      // console.log("adssata", AllAdsByUserData.record);
      // console.log("next page data", nextPageData);

      // Append new data while keeping the old data
      setAds((prevAds: any) => {
        // console.log("Previous ads:", prevAds); // Log previous blogs before updating
        return [...prevAds]; // Return the updated blogs (in this case, no change is made)
      });

      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };

  useEffect(() => {
    if (AllAdsByUserData && AllAdsByUserData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setAds(AllAdsByUserData.record.slice(0, pageSize));
      } else {
        // Append new data for subsequent pages
        setAds((prevAds: any) => [...prevAds, ...AllAdsByUserData.record]);
      }
    }
  }, [AllAdsByUserData]);
  // console.log("ads", ads);

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.user2} />

      <div className="custom-container mx-auto">
        {/* Heading */}

        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
          <div className="mb-8 xxs:mt-[45px] lg:mt-0">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl xxs:px-3 lg:px-0 lg:text-[40px] font-figtree font-extrabold  xxs:white text-theme mb-[32px]">
            Individual User <span className="text-theme-orange">Profile</span>
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0 xxs:mb-[50px] md:mb-16 ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. 
          </p>
        </div>
        {/* User Card */}
        <div className="mb-10 bg-transparent shadow-2xl lg:mb-8 border-gray-300 rounded-[12px]">
          <div className="grid grid-cols-4 gap-5">
            <div className="col-span-4">
              <img
                className="rounded-t-lg w-full xxs:h-[150px] md:h-[200px] object-cover"
                src="/images/user_bg.png"
                alt=""
              />
            </div>
            <div className="col-span-4 grid grid-cols-5 gap-5 px-4 relative">
              <div className="xxs:col-span-0 lg:col-span-1  relative">
                <div className="lg:w-[170px] xl:w-[170px] xl:h-[170px]  md:w-[170px] xxs:w-[90px] xxs:h-[90px] w-full md:h-[150px] lg:h-[170px] rounded-lg flex md:flex-col items-center justify-center absolute xxs:top-[20px] md:top-0 md:left-1 lg:left-2 xl:left-4 xxs:left-[8px] -translate-y-20">
                  <img
                    className="w-full"
                    src="/images/writersquare.png"
                    alt=""
                  />
                  <p className="xxs:hidden flex-row lg:flex text-green-500 text-[15px] xxs:mt-4 flex items-center font-lexend whitespace-nowrap">
                    <MdiCircle size={16} />{" "}
                    <span className="ml-2">User is Online now!</span>
                  </p>
                </div>

                {/* User Online text positioned right of the image on mobile */}
              </div>
              <div className="lg:hidden xxs:flex xxs:ml-4 xxs:items-center xxs:mt-6 absolute top-[-40px] right-0 justify-end">
                <p className="lg:hidden font-lexend  text-green-500 pr-2 text-[12px] md:text-[14px] mt-1 flex items-center whitespace-nowrap">
                  <MdiCircle size={16} />
                  <span className="pl-1.5">User is Online now!</span>
                </p>
              </div>

              <div className="lg:col-span-4 md:mt-[70px]  xxs:col-span-5  xxs:mt-4 lg:mt-0 xxs:flex xxs:flex-col md:flex md:flex-row justify-between">
                <div className="">
                  <h3 className="font-bold text-[#3A4E5F] text-[30px]">
                    {
                      Array.from(
                        new Set(
                          AllAdsByUserData?.record?.map(
                            (ad: any) => ad?.owner_id?.name
                          )
                        )
                      ) as React.ReactNode[]
                    }
                  </h3>
                  <div className="flex xxs:gap-0.5 md:gap-1 xxs:mb-2 mt-[-3px] lg:mt-1 items-center">
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar size={16} />
                    <p className="text-[#6F6D6D] text-[13px] ml-2">4.1</p>{" "}
                    {/* Added ml-2 for left margin */}
                  </div>

                  <p className="text-[#6F6D6D] text-[15px] mt-3 md:mb-0 lg:mb-3 xxs:mb-3">
                    Member Since:{" "}
                    <span>
                      {moment(
                        AllAdsByUserData?.record?.[0]?.owner_id?.createdAt
                      ).fromNow()}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col md:gap-0 md:mt-0 xxs:mt-2 xxs:gap-2">
                  <div className="flex gap-3  md:justify-end mb-2 ">
                    <button className="bg-theme-orange border border-gray-300 border-solid px-4 py-2 text-center font-bold md:w-[150px] font-figtree md:text-[14px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-center items-center">
                      <HugeiconsMessageMultiple01 color="white" size={16} />{" "}
                      <span className="text-white">Chat</span>
                    </button>
                    <button className="border bg-theme border-gray-300 border-solid px-4 py-2 text-center font-bold font-figtree   md:w-[150px]   md:text-[14px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-center items-center">
                      <FluentMailRead24Regular color="white" size={16} />
                      <span className="text-white">Message</span>
                    </button>
                  </div>

                  <div className="flex gap-2   justify-end mb-2 xxs:w-[200px] md:w-full">
                    <button className="w-[310px] border border-gray-300 border-solid text-center font-bold font-lexend md:text-[18px] xxs:text-[12px] rounded-lg flex flex-row gap-2 justify-start items-center overflow-hidden md:flex-nowrap">
                      <span className="bg-[#f2f4f8] h-full flex items-center px-3">
                        <LogosWhatsappIcon />
                      </span>
                      <span className="text-theme xxs:px-2 md:px-4 py-2 md:whitespace-nowrap">
                        Chat Via Whatsapp
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col md:mt-3 lg:mt-3 gap-3 col-span-4 px-4 lg:px-6">
              <p className="text-theme font-figtree xxs:font-semibold xxs:text-[20px] lg:font-extrabold lg:text-[24px] ">
                About:
              </p>
              <p className="text-[#777676] xxs:text-[14px] lg:text-[20px] ">
                {AllAdsByUserData?.record?.map((ad: any) => ad?.description)}
              </p>
            </div>
            <div className="col-span-4 px-4  lg:px-6">
              <div className="flex flex-row lg:mt-6 lg:mb-3 flex-wrap gap-3 justify-between items-center">
                <div className="flex flex-row flex-wrap justify-center items-center gap-3">
                  <HugeiconsGlobe02 color="#3A4E5F" size={24} />
                  {AllAdsByUserData?.website && (
                    <Link
                      href={AllAdsByUserData.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#3A4E5F] hover:underline"
                    >
                      <HugeiconsGlobe02 color="#3A4E5F" size={22} />
                      <span>Visit My Website</span>
                    </Link>
                  )}
                </div>
                <div className="flex flex-row flex-wrap justify-center items-center gap-3">
                  <span className="text-theme text-[13px] font-semibold">
                    Follow On:
                  </span>
                  <div className="flex items-center justify-center gap-3">
                    {icons
                      ?.filter(
                        (icon) =>
                          icon.component.type !== MdiEmailOutline && // Exclude MdiEmailOutline
                          AllAdsByUserData?.social_profile?.[icon.name] // Only include available profiles
                      )
                      ?.map((icon, index) => (
                        <a
                          key={index}
                          href={AllAdsByUserData?.social_profile?.[icon.name]}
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
                      ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-4 px-4  lg:px-6 mb-12 lg:mb-[54px]">
              <div className="flex md:flex-row xxs:flex-col flex-wrap gap-3 justify-around md:items-center bg-[#f2f4f8] rounded-[7px] lg:h-[82px] p-3">
                <div className="flex flex-row flex-wrap gap-3">
                  <MaterialSymbolsPhoneInTalk color="#FF8267" size={24} />
                  <span className="text-[#7C7979] font-lexend text-[16px] ">
                    +91 9632587410
                  </span>
                </div>
                <div className="flex flex-row flex-wrap gap-3">
                  <MaterialSymbolsMailSharp color="#FF8267" size={24} />
                  <span className="text-[#7C7979] font-lexend text-[16px]">
                    needhelp@gmail.com
                  </span>
                </div>
                <div className="flex flex-row  gap-3">
                  <MaterialSymbolsLocationOn color="#FF8267" size={24} />
                  <span className="text-[#7C7979] font-lexend text-[16px]">
                    Solanki Dairy, Shikargarh Jodhpur{" "}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* mobile view for the user  */}

        {/* <div className="md:hidden mb-10 bg-white rounded-[12px]">
          <div className="flex flex-col">
            <div className=" flex flex-row ">
              <div className="col-span-4">
                <img className="w-full" src="/images/user_bg.png" alt="" />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="flex justify-between items-center w-full px-4">
                <div className="flex items-center mt-4 text-green-500 text-[14px]">
                  <MdiCircle size={16} />
                  <span className="ml-2">User is Online now!</span>
                </div>

                <div className="mt-4 flex items-center text-gray-700 text-[14px]">
                  <span>Member Since: 3 Years</span>
                </div>
              </div>

              <div className="flex  items-center justify-center ">
                <div className="relative">
                  <div className="md:w-[120px] md:h-[120px] xxs:w-[55px] xxs:h-[55px] border-4 border-gray-300 rounded-full overflow-hidden absolute bottom-[30px] flex items-center justify-center">
                    <img
                      className="w-full h-full object-cover"
                      src="/images/writersquare.png"
                      alt="User"
                    />    </div>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold text-[#3A4E5F] mt-4  text-[30px]">
                    Ramesh Singh
                  </h3>
                  <div className="flex gap-2 mt-2 items-center">
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar color="#FFC56F" size={16} />
                    <MaterialSymbolsKidStar size={16} />
                    <p className="text-[#6F6D6D] text-[13px]">4.1</p>
                  </div>
                </div>




              </div>

            </div>

          </div>
        </div> */}

        {/* Duration and Image */}
        <div className="mt-[100px] xxs:px-4 md:px-0 grid md:grid-cols-3 grid-cols-1 gap-4">
          <div className="col-span-2 flex flex-row justify-between">
            <p className="md:pl-3  text-theme xxs:font-bold font-figtree lg:font-extrabold lg:text-[30px]">
              All Ads by{" "}
              {[
                ...(Array.from(
                  new Set(
                    AllAdsByUserData?.record?.map(
                      (ad: any) => ad?.owner_id?.name
                    )
                  )
                ) as React.ReactNode[]),
              ]}
            </p>
            <p className="text-theme flex justify-center items-center font-semibold font-figtree text-[16px]">
              Showing {AllAdsByUserData?.record?.length} Ads
            </p>
          </div>
        </div>

        {/* Short description */}
        <div className="md:pl-3  grid md:grid-cols-3 grid-cols-1 gap-4 mt-12 mx-4 md:mx-0">
          {/* Description */}
          <div className="md:col-span-2 col-span-1">
            {/* <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3  gap-x-3 gap-y-9">
              {loading ? (
                <>
                  {[...Array(9)].map((_, i) => (
                    <LoadingPlaceholder key={i} />
                  ))}
                </>
              ) : (
                ads?.map((ad, index) => <FeatureAdCard ad={ad} key={index} />)
              )}
            </div> */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3 gap-x-3 ">
              {" "}
              {ads?.length > 0 && (
                <FeatureAdCard multipleAd={true} adsList={ads} />
              )}
            </div>

            {/* <FeatureAdsByUserCard /> */}
            <div className="mt-6 col-span-4 justify-center">
              {AllAdsByUserData?.totalPages > currentPage && (
                <div className="text-center mt-5 mb-20">
                  <GreyButton
                    onClick={loadMoreAds}
                    text={loadingMore ? "Loading..." : "More Ads"}
                  />
                </div>
              )}
            </div>

            {/* Review Section */}
            <ReviewsSection reference_type="User" reference_id={user?._id} />
            {/*  */}
          </div>
          {/* Sidebar */}
          <div className="col-span-1">
            <div className="flex flex-col md:max-w-[300px] cmd:max-w-[300px] lg:max-w-[375px]  sm:flex-row md:flex-col w-full gap-2">
              {/* SponsoredAds */}
              <FeatureAdCard />
              <div className="flex-shrink-0 w-full sm:w-[325px] md:w-full lg:w-full pr-3">
                {/* <SponsoredAds /> */}
              </div>

              {/* Post Ads */}
              <div className="md:mt-12 xxs:mt-5 sm:mt-0 sm:mr-3 md:w-full xl:mr-0 rounded-[12px] lg:w-full sm:w-1/2 md:w-auto xxs:mb-5 md:mb-8  pr-3">
                <img
                  src="/images/adPoster.png"
                  alt="adPoster"
                  className="w-full h-auto" /* Ensure the image scales properly */
                />
              </div>
            </div>

            {/*  */}

            {/* Popular Articles */}
            <SponsoredBusiness businesses={featureBusinesses} />

            <div className="max-w-full md:w-[300px]  lg:mt-[45px]  lg:w-[375px]  w-full gap-4 md:gap-0 flex flex-col sm:flex-row md:block  pr-3">
              {/* Section */}
              <div className="bg-theme-light-blue lg:w-full px-5 py-8 rounded-[12px] xxs:mt-6 sm:mt-5 md:mt-16 w-full sm:w-1/2 md:w-auto  pr-3">
                <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-5">
                  Ad Tags
                </div>
                <div className="relative w-full  flex items-center bg-white font-figtree text-[18px] rounded-lg px-3 mb-10   pr-3">
                  <RivetIconsMagnifyingGlass />
                  <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    className="w-full py-2 px-4  text-gray-700 rounded-lg outline-none"
                    placeholder="Search Tags"
                  />
                </div>

                <TagsListButton />
              </div>

              {/* End Section */}
              <div className="md:mt-8 xxs:mt-5  sm:mr-3 md:mr-0 xl:mr-0 rounded-[12px] lg:w-full sm:w-1/2 md:w-auto xxs:mb-5 md:mb-4 ">
                <img
                  src="/images/adPoster.png"
                  alt="adPoster"
                  className="w-full"
                />
              </div>
            </div>
            {/*  */}

            {/* Promote Ad */}
            <div className=" cxs:hidden md:block  mt-5 lg:mt-[60px]  md:pr-3">
              <div className="uppercase h-[450px] lg:w-full bg-theme-orange p-6 lg:text-[40px] xxs:text-[30px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12">
                Promote Your Ad
              </div>
              {/*  */}
              {/* Promote Business */}
              <div className="uppercase h-[450px] lg:w-full bg-theme p-6  lg:text-[40px] xxs:text-[30px] font-bold rounded-[12px] text-white text-wrap break-words flex items-center justify-center text-center mb-12 ">
                Promote Your Business
              </div>
            </div>

            <div className="hidden cxs:flex md:hidden flex-col pl-2 cxs:flex-row gap-3 mt-5 lg:mt-[60px]">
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
          <div>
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
