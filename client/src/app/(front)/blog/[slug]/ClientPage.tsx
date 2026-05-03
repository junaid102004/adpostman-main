"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import CommonBanner from "@/components/home/CommonBanner";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import Sponsored from "@/components/common/Sponsored";
import TagsListButton from "@/components/common/TagsListButton";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import {
  MaterialSymbolsCalendarToday,
  MaterialSymbolsMenuBookOutlineSharp,
  Fa6BrandsFacebookF,
  Fa6BrandsYoutube,
  Fa6BrandsLinkedinIn,
  Fa6BrandsInstagram,
  Fa6BrandsXTwitter,
  MdiEmailOutline,
  MdiTag,
  HugeiconsMessageMultiple01,
  MdiEmailArrowRightOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import CommentSection from "@/components/common/CommentSection";
import { Business } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import { pageAPI } from "@/constant/common";
import { useParams, useRouter } from "next/navigation";
import useFetchApiData from "@/hooks/useFetchApiData";
import Link from "next/link";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import SponsoredBusiness from "@/components/common/SponsoredBusiness";
import { useAppSelector } from "@/lib/hooks";
import { toast } from "react-toastify";

const ad = {
  id: 1,
  user_id: 1,
  label: "Wellness Spa Yashodanagar Satara & Services",
  description: "Wellness Spa Yashodanagar Satara & Services",
  price: 50000,
  price_type: 1,
  image: "/images/featureads-img2.jpg",
  location_url: "",
  video: "",
  tags: "Articles",
  rating_avg: 4.5,
  rating_count: 24,
  views: 200,
  status: 1,
  is_feature: 1,
  created_at: "2024-10-01 09:57:23",
  category_name: "Articles",
  country_name: "India",
  state_name: "Rajasthan",
  city_name: "Jodhpur",
};

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
  avatar: string;
  replies?: Comment[];
}

const initialComments: Comment[] = [
  {
    id: "1",
    author: "Meghraj Singh",
    content:
      "How this one is possible, in this blog we can discuss all things which will help in starting your own business without investing any money in property and even in other resources.",
    date: "June 12, 2024",
    avatar: "/images/writer.png",
    replies: [
      {
        id: "2",
        author: "Meghraj Singh",
        content:
          "We went down the lane, by the body of the man in black, sodden now from the overnight hail, and broke into the woods at the foot of the hill.",
        date: "June 12, 2024",
        avatar: "/images/writer.png",
        replies: [
          {
            id: "3",
            author: "Meghraj Singh",
            content:
              "We went down the lane, by the body of the man in black, sodden now from the overnight hail, and broke into the woods at the foot of the hill.",
            date: "June 12, 2024",
            avatar: "/images/writer.png",
          },
        ],
      },
      {
        id: "4",
        author: "Meghraj Singh",
        content:
          "We went down the lane, by the body of the man in black, sodden now from the overnight hail, and broke into the woods at the foot of the hill.",
        date: "June 12, 2024",
        avatar: "/images/writer.png",
      },
    ],
  },
  {
    id: "5",
    author: "Meghraj Singh",
    content:
      "We went down the lane, by the body of the man in black, sodden now from the overnight hail, and broke into the woods at the foot of the hill.",
    date: "June 12, 2024",
    avatar: "/images/writer.png",
  },
  {
    id: "6",
    author: "Meghraj Singh",
    content:
      "We went down the lane, by the body of the man in black, sodden now from the overnight hail, and broke into the woods at the foot of the hill.",
    date: "June 12, 2024",
    avatar: "/images/writer.png",
  },
  {
    id: "7",
    author: "Meghraj Singh",
    content:
      "We went down the lane, by the body of the man in black, sodden now from the overnight hail, and broke into the woods at the foot of the hill.",
    date: "June 12, 2024",
    avatar: "/images/writer.png",
  },
];

export default function ClientPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug;
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const [ip, setIp] = useState("");

  const {
    data: articleData,
    error: articleError,
    loading: articleLoading,
  } = useFetchApiData<any>({
    url: `getArtical/${slug}`,
  });

  const {
    data: commentData,
    error: commentError,
    loading: commentDataLoading,
  } = useFetchApiData<any>({
    url: `commentBlog/${articleData?._id}`,
  });
  const [blogCommentList, setBlogCommentList] = useState(commentData?.record);
  const [inputValue, setInputValue] = useState<string>("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [commentloading, setCommentLoading] = useState(false);

  useEffect(() => {
    if (commentData?.record) {
      setBlogCommentList(commentData.record);
    }
  }, [commentData]);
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
    console.log("isLogin state:", isLogin);
    console.log("Current IP:", ip);

    const sendViewCount = async () => {
      if (!isLogin) {
        console.log("Redirecting to login... (isLogin is false)");
        return router.push("/login");
      }

      // Ensure all required values are available
      if (!ip || !articleData?._id || !user?._id) {
        console.log("Skipping API call due to missing data:", { ip, articleData, user });
        return;
      }

      try {
        const { data } = await AxiosHelper.postData(`viewCount/`, {
          referenceId: articleData?._id,
          type: "blog",
          ipAddress: ip,
          userId: user?._id,
        });

        console.log("View count response:", data);
      } catch (error) {
        console.error("Error updating view count:", error);
      }
    };

    if (ip) sendViewCount(); // ✅ Only call when IP is available
  }, [isLogin, ip, articleData?._id, user?._id, router]);
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const { data } = await AxiosHelper.getData("businesses/featured");
  //       setFeatureBusinesses(data?.data);
  //     } catch (error) {
  //       console.error("Error fetching featured advertisements:", error);
  //     } finally {
  //     }
  //   };
  //   fetchData();
  // }, []);

  const icons = [
    { component: <Fa6BrandsYoutube size={16} />, color: "#3A4E5F" },
    { component: <Fa6BrandsFacebookF size={16} />, color: "#3A4E5F" },
    { component: <Fa6BrandsLinkedinIn size={16} />, color: "#3A4E5F" },
    { component: <Fa6BrandsInstagram size={16} />, color: "#3A4E5F" },
    { component: <Fa6BrandsXTwitter size={16} />, color: "#3A4E5F" },
    { component: <MdiEmailOutline size={16} />, color: "#3A4E5F" },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.articles1} />

      <div className="custom-container mx-auto section-gap px-4">
        <h1
          style={{ lineHeight: "1.2" }}
          className="text-2xl cxs:text-3xl md:text-4xl lg:text-[46px] text-center font-figtree font-extrabold text-theme mb-4"
        >
          {articleData?.title}
        </h1>
        <div className="flex justify-between xs:justify-center xs:gap-12">
          <div className="flex flex-row items-center gap-2 xs:gap-4">
            <div>
              <img
                className="object-fill h-[46px] w-[46px] rounded-full"
                src="/images/person.png"
                alt=""
              />
            </div>
            <div className="flex flex-row gap-2">
              <span className="text-xl cxs:text-[23.84px] text-sub-theme">
                by
              </span>
              <span className="text-xl cxs:text-[23.84px] text-center font-figtree font-extrabold  text-sub-theme">
                <Link href={`/author/${articleData?.author_id?.slug}`}>
                  {articleData?.author_id?.author_name}
                </Link>
              </span>
            </div>
          </div>
          <div className="flex flex-row items-center">
            <div
              style={{ backgroundColor: "#ebeff6" }}
              className="text-base cxs:text-[20px] px-3 sm:px-6 py-1 text-sub-theme table rounded-md font-semibold"
            >
              {articleData?.category_id?.name}
            </div>
          </div>
        </div>
        {/* Duration and Image */}
        <div className="mt-10">
          <div className="relative w-full h-[400px] sm:h-[450px] md:h-[550px]">
            <Image src="/images/article1.png" fill alt="" />
          </div>
          <div className="mt-6 flex justify-between items-center">
            <div className="flex flex-col cxs:flex-row justify-start cxs:justify-normal gap-1 cxs:gap-4 items-start cxs:items-center">
              <div className="bg-[#F2F4F8] h-[40px] w-[40px] rounded-full flex items-center justify-center">
                <MaterialSymbolsCalendarToday />
              </div>
              <span className="text-sub-theme text-sm cxs:text-base px-1">
                Published on{" "}
                {new Date(articleData?.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex flex-col cxs:flex-row justify-start cxs:justify-normal gap-1 cxs:gap-4 items-start cxs:items-center">
              <div className="bg-[#F2F4F8]  h-[40px] w-[40px] rounded-full flex items-center justify-center">
                <MaterialSymbolsMenuBookOutlineSharp />
              </div>
              <span className="text-sub-theme text-sm cxs:text-base px-1">
                {articleData?.read_time} Minute Read{" "}
              </span>
            </div>
            <div className="flex flex-col cxs:flex-row justify-start cxs:justify-normal gap-1 cxs:gap-4 items-start cxs:items-center">
              <div className="bg-[#F2F4F8]  h-[40px] w-[40px] rounded-full flex items-center justify-center">
                <MaterialSymbolsVisibilityOutline />
              </div>
              <span className="text-sub-theme text-sm cxs:text-base px-1">
                {articleData?.views} Reads{" "}
              </span>
            </div>
          </div>
        </div>

        {/* Short description */}
        <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-8 sm:mx-4 md:mx-0">
          {/* Description */}
          <div className="md:col-span-2 col-span-1 text-sub-theme">
            {/* Short description */}
            <div className="mb-8">
              <p
                className="mb-3"
                dangerouslySetInnerHTML={{ __html: articleData?.content }}
              ></p>
            </div>
            {/* End Short description */}
            {/* Table of Contents */}
            <div className="bg-theme-light-blue p-5 sm:p-5 rounded-[8px] my-5 md:my-10">
              <h4 className="text-[18px] font-figtree text-theme font-extrabold">
                Table of Contents
              </h4>
              <div className="mt-5">
                <ul className="list-none list-inside font-figtree font-semibold">
                  <li className="mb-3">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                        1
                      </div>
                      <a
                        href="#section-1"
                        className="text-[#3694ec] text-sm sm:text-base"
                      >
                        Lorem Ipsum is simply dummy text
                      </a>
                    </div>
                  </li>
                  <li className="mb-3">
                    <div className="flex items-center mb-3">
                      <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                        2
                      </div>
                      <a
                        href="#section-1"
                        className="text-[#3694ec] text-sm sm:text-base"
                      >
                        Lorem Ipsum is simply dummy text
                      </a>
                    </div>
                    <ul className="list-none list-inside ml-3">
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            2.1
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            2.2
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            2.3
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            2.4
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                    </ul>
                  </li>
                  <li className="mb-3">
                    <div className="flex items-center mb-3">
                      <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                        3
                      </div>
                      <a
                        href="#section-1"
                        className="text-[#3694ec] text-sm sm:text-base"
                      >
                        Lorem Ipsum is simply dummy text
                      </a>
                    </div>
                    <ul className="list-none list-inside ml-3">
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            3.1
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            3.2
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            3.3
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                      <li className="mb-3">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center min-w-[24px] min-h-[24px] font-extrabold text-[10px] border-2 border-gray-300 rounded-full me-3">
                            3.4
                          </div>
                          <a
                            href="#section-1"
                            className="text-[#3694ec] text-sm sm:text-base"
                          >
                            Lorem Ipsum is simply dummy text
                          </a>
                        </div>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
            {/* End Table of Contents */}
            {/* Description */}
            <div className="mb-10">
              <h2 className="text-xl font-semibold text-theme dark:text-white mb-5 md:mb-8">
                Buyers can check the product list and price
              </h2>
              <ul className=" list-decimal list-inside mb-3 text-sub-theme pl-3 text-sm sm:text-base">
                <li className="mb-7">
                  They can also apply coupon codes or purchase at a discounted
                  rate
                </li>
                <li className="mb-7">
                  They will add their needy products to the cart and get them at
                  their delivery address
                </li>
                <li className="mb-7">
                  Available multiple online payment options to pay instant
                </li>
                <li className="mb-7">
                  Easily track their order status and also they can schedule
                  delivery time and date according to their acceptance time.
                </li>
              </ul>

              <p className="text-sm sm:text-base">
                Ecommerce platforms make it possible to sell anything, anytime
                and anywhere in the globe without having a physical shop or any
                other resources
              </p>
            </div>
            <div className="mb-10 md:mt-[130px] flex flex-col sm:flex-row gap-3 items-center">
              <div className="flex-shrink-0 w-full sm:w-1/2 sm:py-4">
                <img
                  className="w-full"
                  src="/images/article1.png"
                  alt="Article 1"
                />
              </div>
              <div className="flex-shrink-0 w-full sm:w-1/2 sm:py-4">
                <img
                  className="w-full"
                  src="/images/article1.png"
                  alt="Article 1"
                />
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-xl font-semibold text-theme dark:text-white mb-6">
                Buyers can check the product list and price
              </h2>
              <ul className="list-decimal list-inside mb-3 text-sub-theme pl-3 text-sm sm:text-base">
                <li className="mb-7">
                  They can also apply coupon codes or purchase at a discounted
                  rate
                </li>
                <li className="mb-7">
                  They will add their needy products to the cart and get them at
                  their delivery address
                </li>
                <li className="mb-7">
                  Available multiple online payment options to pay instant
                </li>
                <li className="mb-7">
                  Easily track their order status and also they can schedule
                  delivery time and date according to their acceptance time.
                </li>
              </ul>

              <p className="text-sm sm:text-base">
                Ecommerce platforms make it possible to sell anything, anytime
                and anywhere in the globe without having a physical shop or any
                other resources
              </p>
              <p className="md:mt-12   text-sm sm:text-base">
                How this one is possible, in this blog we can discuss all things
                which will help in starting your own business without investing
                any money in property and even in other resources. For that
                first, you need to understand what eCommerce is and how to start
                your own eCommerce business from any location? is the in Jodhpur
                and helps people to start their own ecommerce platform.
                Ecommerce is the name niche that we prefer when we have products
                and want to sell them through an online platform which can be a
                Website or Mobile App. Buyers visit our eCommerce platform to
                purchase products according to their needs.
              </p>
            </div>

            {/* Share */}
            <div className="mb-10 md:mb-14 bg-theme-light-blue p-5 rounded-[12px] my-5">
              <h3 className="font-normal text-theme font-lexend text-[22px] mb-3 text-center">
                Share this article on
              </h3>

              <div className="flex items-center justify-center gap-3 xs:gap-5 md:gap-3">
                {icons.map((icon, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center border border-[#E6E6E6] hover:border-[#FF6347] rounded-full min-w-[30px] min-h-[30px] cxs:min-w-[45px] cxs:min-h-[45px]"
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
            {/* Tags */}
            <div className="mb-10 grid grid-cols-6 gap-x-3">
              <div className="col-span-2 cxs:col-span-1">
                <div className="flex items-center gap-3">
                  <div className="w-[24px] h-[24px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                    <MdiTag size={12} />
                  </div>
                  <h3 className="font-semibold text-[#3A4E5F] text-[16px]">
                    Tags
                  </h3>
                </div>
              </div>
              <div className="col-span-4 cxs:col-span-5">
                <div className="flex items-start gap-4 cxs:gap-7 overflow-x-auto pb-2">
                  {[
                    "cafe",
                    "hotel",
                    "entertainment",
                    "restaurant",
                    "shopping",
                    "nightlife",
                  ].map((tag, index) => (
                    <div
                      key={index}
                      className="text-[#777676] border-b-2 border-[#777676] hover:text-[#FF6347] hover:border-[#FF6347] cursor-pointer"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Writer Details */}
            <div className="mb-10 border border-gray-300 flex flex-col items-end py-5 px-4 lg:px-10 rounded-[12px]">
              <div className="flex flex-col sm:flex-row gap-1 sm:gap-8 justify-end">
                <div className="mb-5 lg:mb-0 flex justify-start">
                  <div className="w-[110px] h-[110px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                    <Image
                      className="w-full"
                      src="/images/writer.png"
                      alt="Writer"
                      width={110}
                      height={110}
                    />
                  </div>
                </div>
                <div className="w-full flex flex-col gap-1 mb-5 lg:mb-0">
                  <h3 className="font-bold text-[#3A4E5F] text-[30px]">
                    {articleData?.author_id?.author_name}
                  </h3>
                  <p className="text-[#777676] text-[13px] mb-2">
                    Content Writer at{" "}
                    <span className="text-[#FF6347]">AdPostman</span>
                  </p>
                  <p className="text-[#777676] mt-2 text-[15px] ">
                    {articleData?.author_id?.about_author}
                  </p>
                </div>
              </div>
              <div className="w-full lg:w-[170px] flex justify-end items-end">
                <button className="pl-0 lg:pl-[10px] w-full lg:w-full">
                  <div className="rounded-[4px] overflow-hidden">
                    <div className="h-[35px] flex items-center bg-[#ff8267]">
                      <span className="flex items-center text-center ps-3 w-full h-full text-[10px] capitalize text-theme font-medium relative">
                        <Link href={`/author/${articleData?.author_id?.slug}`}>
                          Read full Bio
                        </Link>
                        <div className="flex items-center pl-3.5 bg-[#ff957e] w-[55px] h-[40px] absolute right-[-10px] top-[0px] rotate-[375deg] text-[20.12px]">
                          <svg
                            width="25"
                            height="24"
                            className="rotate-[340deg] relative bottom-1"
                            viewBox="0 0 25 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M16.15 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.15L13.3 8.15q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L19.3 11.3q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.575 4.575q-.3.3-.712.288t-.713-.313q-.275-.3-.288-.7t.288-.7z"
                              fill="#3A4E5F"
                            />
                          </svg>
                        </div>
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Comments */}

            <div className="mb-10  grid grid-cols-5">
              <div className="col-span-5 md:mb-0 md:mt-12">
                <div className="flex items-center gap-3">
                  <div className="w-[24px] h-[24px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                    <HugeiconsMessageMultiple01 size={14} />
                  </div>
                  <h3 className="font-semibold text-theme text-[19px]">
                    Comments
                  </h3>
                  <h3 className="font-semibold text-theme text-[19px]">{blogCommentList?.length}</h3>
                </div>
              </div>
              <div className="col-span-5 mb-5">
                <CommentSection initialComments={blogCommentList} />
              </div>
            </div>

            {/* Leave Comments */}

            <div className="mb-10 border shadow-lg rounded-lg p-4 cmd:p-7">
              <div className="flex items-center gap-3  mb-5 ">
                <div className="w-[30px] h-[30px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                  <MdiEmailArrowRightOutline size={16} />
                </div>
                <h3 className="font-semibold text-[#3A4E5F] text-[20px]">
                  Leave a Comment
                </h3>
              </div>
              <Formik
                enableReinitialize
                initialValues={{
                  name: user?.name,
                  email: user?.email,
                  blogId: articleData?._id,
                  comment: "",
                }}
                validationSchema={Yup.object({
                  comment: Yup.string().required("Comment is required"),
                })}
                onSubmit={async (values, { setSubmitting, resetForm }) => {
                  setCommentLoading(true);
                  try {
                    if (!isLogin) {
                      toast.error("First Login");
                      setCommentLoading(false);
                      return router.replace("/login");
                    }
                    console.log("values", values);
                    const {data} = await AxiosHelper.postData(
                      "commentBlog",
                      values
                    );
                    setBlogCommentList((prev:any)=>([data?.data, ...prev]))
                    resetForm();
                  } catch (error) {
                    console.error("Error submitting comment", error);
                  } finally {
                    setCommentLoading(false);
                    setSubmitting(false);
                  }
                }}
              >
                {({ isSubmitting }) => (
                  <Form>
                    <div>
                      <Field
                        as="textarea"
                        name="comment"
                        className="w-full h-[160px] outline-none border rounded-lg p-3 mt-3"
                        placeholder="Enter your comment here..."
                      />
                      <ErrorMessage
                        name="comment"
                        component="div"
                        className="text-red-500"
                      />
                    </div>
                    {/* <div>
                  <input
                    type="text"
                    className="w-full border rounded-lg p-3 mt-3"
                    placeholder="Enter your name here..."
                  />
                </div>
                <div>
                  <input
                    type="email"
                    className="w-full border rounded-lg p-3 mt-3"
                    placeholder="Enter your email here..."
                  />
                </div> */}
                    <div className="mt-4 cmd:mt-7 md:grid cmd:grid-cols-2 xxs:grid-rows-2 mb-2  items-center">
                      <div className="col-span-1 items-center ">
                        <p className="text-[#6F6D6D] text-[12px] md:whitespace-nowrap flex items-center gap-2 px-2 cmd:px-0 cms:px-0 md:gap-0 mb-3">
                          Comments are reviewed and must adhere to our&nbsp;
                          <span className="text-[#3694ec] text-[12px] md:whitespace-nowrap">
                            comments policy.
                          </span>
                        </p>
                      </div>

                      <div className="col-span-1   cmd:pl-3 flex cmd:justify-end items-center ">
                        <button
                          type="submit"
                          disabled={isSubmitting || commentloading}
                          className="pr-1 rounded-[4px] h-[40px] w-[90%] sm:w-1/2 text-[12px] capitalize font-medium text-theme flex justify-between items-center"
                          style={{
                            background:
                              "linear-gradient(135deg, #ff8267 70%, #ff957e 20%)",
                          }}
                        >
                          <span className="pl-3">
                            {commentloading
                              ? "Submitting..."
                              : "Submit Comment"}
                          </span>
                          <svg
                            width="25"
                            height="24"
                            viewBox="0 0 25 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M16.15 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.15L13.3 8.15q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L19.3 11.3q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.575 4.575q-.3.3-.712.288t-.713-.313q-.275-.3-.288-.7t.288-.7z"
                              fill="#3A4E5F"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
          {/* Sidebar */}
          <div className="col-span-1 md:px-2">
            {/* Search Article */}
            <div className="bg-white p-10 rounded-[12px] mb-5 flex flex-col justify-center shadow-allside">
              <div className="relative border flex items-center bg-theme-light-blue font-figtree text-[18px] rounded-lg px-3 mb-10">
                <RivetIconsMagnifyingGlass />
                <input
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  className="w-full py-2 px-4 bg-theme-light-blue text-gray-700 rounded-lg outline-none"
                  placeholder="Search Articles"
                />
              </div>
              <button className="text-white bg-[#FF8267] px-2 py-2 text-center font-bold font-figtree text-[18px] rounded-lg">
                Search
              </button>
            </div>
            {/* End Search Article */}

            {/* Categories */}
            <div className="bg-white py-6 mt-14 rounded-[12px] mb-5 shadow-allside">
              <div className="w-[90%] mx-auto border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg">
                Categories
              </div>
              <ul className="py-4">
                <li>
                  <div className="flex justify-between border-b px-6 py-3">
                    <span className="font-bold text-lg text-theme">Cafe</span>
                    <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                      12
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex justify-between border-b px-6 py-3">
                    <span className="font-bold text-lg text-theme">Spa</span>
                    <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                      12
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex justify-between border-b px-6 py-3">
                    <span className="font-bold text-lg text-theme">Bar</span>
                    <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                      12
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex justify-between border-b px-6 py-3">
                    <span className="font-bold text-lg text-theme">Salon</span>
                    <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                      12
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex justify-between px-6 pt-3">
                    <span className="font-bold text-lg text-theme">It Hub</span>
                    <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                      12
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            {/*  */}
            <Sponsored />
            {/*  */}

            {/* Popular Articles */}
            <div className="bg-white py-6  mt-14 px-4 rounded-[12px] mb-5 shadow-allside">
              <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg">
                Popular Posts
              </div>
              <ul className="py-1">
                <li className="my-5">
                  <div className="flex flex-row md:flex-col lg:flex-row items-center rounded-xl overflow-hidden shadow-allside">
                    <div className="w-[200px] md:w-full lg:w-[200px] h-[100px] rounded-l overflow-hidden">
                      <img
                        src="/images/blogcardimg.png"
                        className="w-full h-full rounded-l object-cover"
                        alt="Testing Image"
                      />
                    </div>
                    <div className="px-4 md:flex lg:block items-start justify-between">
                      <div className="font-bold mt-3 lg:mt-0 mb-3 text-[16px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
                        Crispy Rice Salad with Cucumbers and Herbs
                      </div>
                      <div className="font-semibold text-[11px] text-[#6E6D6D] bg-[#F5F5F5] w-[42.66px] mt-3 lg:mt-0 py-0.5 text-center rounded">
                        Cafe
                      </div>
                    </div>
                  </div>
                </li>
                <li className="my-5">
                  <div className="flex flex-row md:flex-col lg:flex-row items-center rounded-xl overflow-hidden shadow-allside">
                    <div className="w-[200px] md:w-full lg:w-[200px] h-[100px] rounded-l overflow-hidden">
                      <img
                        src="/images/blogcardimg.png"
                        className="w-full h-full rounded-l object-cover"
                        alt="Testing Image"
                      />
                    </div>
                    <div className="px-4 md:flex lg:block items-start justify-between">
                      <div className="font-bold mt-3 lg:mt-0 mb-3 text-[16px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
                        Crispy Rice Salad with Cucumbers and Herbs
                      </div>
                      <div className="font-semibold text-[11px] text-[#6E6D6D] bg-[#F5F5F5] w-[42.66px] mt-3 lg:mt-0 py-0.5 text-center rounded">
                        Cafe
                      </div>
                    </div>
                  </div>
                </li>
                <li className="my-5">
                  <div className="flex flex-row md:flex-col lg:flex-row items-center rounded-xl overflow-hidden shadow-allside">
                    <div className="w-[200px] md:w-full lg:w-[200px] h-[100px] rounded-l overflow-hidden">
                      <img
                        src="/images/blogcardimg.png"
                        className="w-full h-full rounded-l object-cover"
                        alt="Testing Image"
                      />
                    </div>
                    <div className="px-4 md:flex lg:block items-start justify-between">
                      <div className="font-bold mt-3 lg:mt-0 mb-3 text-[16px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
                        Crispy Rice Salad with Cucumbers and Herbs
                      </div>
                      <div className="font-semibold text-[11px] text-[#6E6D6D] bg-[#F5F5F5] w-[42.66px] mt-3 lg:mt-0 py-0.5 text-center rounded">
                        Cafe
                      </div>
                    </div>
                  </div>
                </li>
                <li className="my-5">
                  <div className="flex flex-row md:flex-col lg:flex-row items-center rounded-xl overflow-hidden shadow-allside">
                    <div className="w-[200px] md:w-full lg:w-[200px] h-[100px] rounded-l overflow-hidden">
                      <img
                        src="/images/blogcardimg.png"
                        className="w-full h-full rounded-l object-cover"
                        alt="Testing Image"
                      />
                    </div>
                    <div className="px-4 md:flex lg:block items-start justify-between">
                      <div className="font-bold mt-3 lg:mt-0 mb-3 text-[16px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
                        Crispy Rice Salad with Cucumbers and Herbs
                      </div>
                      <div className="font-semibold text-[11px] text-[#6E6D6D] bg-[#F5F5F5] w-[42.66px] mt-3 lg:mt-0 py-0.5 text-center rounded">
                        Cafe
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            {/*  */}
            <div className="bg-theme-light-blue p-6  mt-12 rounded-[12px]">
              <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-4">
                Blog Tags
              </div>
              <div className="relative  flex items-center bg-white font-figtree text-[18px] rounded-lg px-3 mb-10">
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

            {/*  */}
            {/*  */}
            {/*  */}

            {/*  */}

            {/*  */}
            <div className=" mt-6 rounded-[12px]">
              <div className="border cmd:flex cmd:ml-14 ml-10 justify-center cmd:w-[70%] w-[75%]  border-theme border-solid py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-4">
                Featured Business
              </div>
              <SponsoredBusiness businesses={featureBusinesses} />

              {/* <NewFeatureBusinessCard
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
            </div>
            {/*  */}

            {/*  */}
            <Sponsored />
            {/*  */}

            {/*  */}
            <div className=" rounded-[12px] mt-6 mb-8">
              <div className="border cmd:flex cmd:ml-14 cmd:justify-center cmd:w-[70%]  border-theme border-solid py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-4">
                Featured Ad
              </div>
              <FeatureAdCard />
            </div>
            <Sponsored />
            {/*  */}
          </div>
        </div>

        {/* Related Posts */}

        {/* <div className="section-gap">
          <RelatedPosts />
        </div> */}
        {/* Free Course & what our users say */}
        <div className=" md:px-12">
          <CourseInfo />
          <ClientFeedback />
        </div>
        {/* Newsletter */}
        <div className="section-gap ">
          <NewsLetterSubscribe />
        </div>
      </div>
    </div>
  );
}
