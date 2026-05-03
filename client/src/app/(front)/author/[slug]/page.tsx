"use client";

import React, { useCallback, useEffect } from "react";
import { useState } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import RelatedPosts from "@/components/common/RelatedPosts";
import GreyButton from "@/components/common/GreyButton";
import SubHeading from "@/components/home/SubHeading";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import Sponsored from "@/components/common/Sponsored";
import TagsListButton from "@/components/common/TagsListButton";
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
} from "@/icons/MaterialSymbolsCalendarToday";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import BlogCards from "../../blog/BlogCards";
import FeatureBusinessCard from "@/components/common/FeatureBusinessCard";
import AxiosHelper from "@/helper/AxiosHelper";
import { Business } from "@/interfaces/common.interface";
import NewFeatureBusinessCard from "@/components/common/NewFeaturedBusinessCard";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";
import { request } from "http";
import { useParams } from "next/navigation";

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

const page = () => {
  const {
    data: FeaturedAdsData,
    loading: FeaturedAdsLoading,
    error: FeaturedAdsError,
  } = useFetchApiData<any>({ url: `advertisement-datatable` });
  // console.log("ads",FeaturedAdsData?.record);
  const [tabs, setTabs] = useState("latest");
  const [inputValue, setInputValue] = useState<string>("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null); // Error state
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false); // Track loading state for "Load More"

  const [authorData, setAuthorData] = useState<any>(null);
  const { slug } = useParams();
  const param = useParams();
  const pageSize = 1;
  const {
    data: blogData,
    error: blogError,
    loading: Loading,
  } = useFetchApiData<any>({
    url: `blog-datatable/author/${slug}?limit=${pageSize}&pageNo=${currentPage}`,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await AxiosHelper.getData("businesses/featured");
        setFeatureBusinesses(data?.data);
      } catch (error) {
        console.error("Error fetching featured advertisements:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  console.log("jwegreugiue", slug);
  // console.log("jwegreugiue", slug);
  const socialBaseUrls: { [key: string]: string } = {
    facebook: "https://www.facebook.com/",
    twitter: "https://twitter.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/in/",
    youtube: "https://www.youtube.com/",
    snapchat: "https://www.snapchat.com/add/",
    skype: "skype:",
    tiktok: "https://www.tiktok.com/@",
    pinterest: "https://www.pinterest.com/",
  };

  // Function to get the correct URL
  const getSocialLink = (platform: string, usernameOrUrl: string) => {
    if (!usernameOrUrl) return null;
    if (usernameOrUrl.startsWith("http")) return usernameOrUrl; // Full URL already

    return socialBaseUrls[platform]
      ? socialBaseUrls[platform] + usernameOrUrl
      : usernameOrUrl; // Use base URL if available, else use as is
  };

  useEffect(() => {
    const fetchAuthorData = async () => {
      try {
        const { data } = await AxiosHelper.getData(`/blogauthor/${slug}`);

        // Check if data.data is an array or an object, and adjust accordingly
        setAuthorData(Array.isArray(data.data) ? data.data : [data.data]);
      } catch (error) {
        console.error("Error fetching author data:", error);
        setError("Failed to fetch author data.");
      } finally {
        setLoading(false);
      }
    };
    fetchAuthorData();
  }, []);

  // Handle load more
  const loadMoreBlogs = async () => {
    if (!loadingMore && blogData.totalPages > currentPage) {
      setLoadingMore(true);

      // Fetch data for the next page (assuming this is part of blogData)
      // const nextPageData = blogData.record.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

      // Append new data while keeping the old data
      setBlogs((prevBlogs) => {
        return [...prevBlogs]; // Return the updated blogs (in this case, no change is made)
      });

      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };

  // UseEffect to initialize the blogs state
  // useEffect(() => {
  //   if (blogData && blogData.record) {
  //     // If it's the first page, set blogs to the initial data
  //     if (currentPage === 1) {
  //       setBlogs(blogData.record.slice(0, pageSize)); // Load the first page initially
  //     } else {
  //       // If it's not the first page, just append new data
  //       setBlogs((prevBlogs) => [...prevBlogs, ...blogData.record]);
  //     }
  //   }
  // }, [blogData, currentPage]);
  useEffect(() => {
    if (blogData && blogData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setBlogs(blogData.record.slice(0, pageSize));
      } else {
        // Append new data for subsequent pages
        setBlogs((prevBlogs) => [...prevBlogs, ...blogData.record]);
      }
    }
  }, [blogData]);

  
  console.log("FeaturedAdsData?.record", FeaturedAdsData?.record);

  const icons = [
    { component: <Fa6BrandsYoutube size={12} />, color: "#3A4E5F" },
    { component: <Fa6BrandsFacebookF size={12} />, color: "#3A4E5F" },
    { component: <Fa6BrandsLinkedinIn size={12} />, color: "#3A4E5F" },
    { component: <Fa6BrandsInstagram size={12} />, color: "#3A4E5F" },
    { component: <Fa6BrandsXTwitter size={12} />, color: "#3A4E5F" },
    { component: <MdiEmailOutline size={12} />, color: "#3A4E5F" },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  return (
    <div>
      <CommonBanner pageAPI={pageAPI.author2} />

      <div className="custom-container mx-auto">
        <div className="w-full md:px-4 xl:px-0">
          {/* Heading */}
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap pb-[68px]">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Blog <span className="text-theme-orange">Author</span>
            </h3>
            <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. 
            </p>
          </div>
          {/* Author Card */}
          {loading && <div className="text-center">Loading...</div>}
          {!loading && error && (
            <>
              <div className="text-center text-red-500">
                {error}
                {/* <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-theme-orange text-white rounded"
        >
          Retry
        </button> */}
              </div>
            </>
          )}
          {loading ? (
            <>Loading...</>
          ) : error ? (
            <>{error}</>
          ) : authorData &&
            Array.isArray(authorData) &&
            authorData?.length > 0 ? (
            authorData.map((item, index) => (
              <div
                key={index}
                className="mb-10 mx-5 shadow-allside px-7 py-9 rounded-[12px]"
              >
                <div className="grid grid-cols-4 gap-5">
                  <div className="col-span-4 grid grid-cols-2 gap-5">
                    <div className="flex flex-wrap gap-5">
                      <div className="w-[160px] h-[160px] bg-[#F2F4F8] rounded-lg flex items-center justify-center col-span-1 mb-8">
                        <img className="w-full" src={item.image} alt="Author" />
                      </div>
                      <div className="col-span-1">
                        <h3 className="font-bold text-[#3A4E5F] text-[28px] cxs:text-[30px]">
                          {item.author_name}
                        </h3>
                        <p className="text-[#777676] font-medium text-[14px] mb-3">
                          {item.designation_id?.name}
                        </p>

                        <div className="flex items-center justify-center gap-3">
                        {icons.map((icon, iconIndex) => (
                            <div
                              key={iconIndex}
                              className="flex items-center justify-center border border-gray-200 hover:border-orange-400 rounded-full w-[33px] h-[33px]"
                              onMouseEnter={() => setHoveredIndex(iconIndex)}
                              onMouseLeave={() => setHoveredIndex(-1)}
                            >
                              {React.cloneElement(icon.component, {
                                color:
                                  hoveredIndex === iconIndex
                                    ? "#FF6347"
                                    : icon.color,
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="float-end">
                        <p className="text-theme font-lexend text-[20px] cxs:text-[23px] font-semibold">
                          Company
                        </p>
                        <p className="text-[#97A5B0] px-1 mt-1 text-xs cxs:text-[15px] font-medium">
                          {item.business_id?.name}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col col-span-4">
                    <p className="text-theme-blue font-lexend text-xl cmd:text-[23px] mb-1 font-semibold">
                      About:
                    </p>
                    <p className="text-sub-theme font-lexend font-normal text-[21px] cxd:text-base">
                      {item.about_author}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No authors found.</p>
          )}
          {loading ? (
            <>Loading...</>
          ) : error ? (
            <>{error}</>
          ) : (
            <div className="section-gap flex flex-col items-center font-figtree">
              <h3 className="text-center text-3xl sm:text-4xl lg:text-[38px] font-figtree font-medium text-gray-400 mb-6">
                Articles by{" "}
                <span className="text-theme font-extrabold">
                  {authorData?.map(
                    (items: any, index: number) => items.author_name
                  )}
                </span>
              </h3>
            </div>
          )}
          {/* Short description */}
          <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-20 mx-4 md:mx-0">
            {/* Description */}
            <div className="md:col-span-2 col-span-1">
              {/* <div className="grid grid-cols-2 gap-4 mb-12"> */}
              <div className="w-full grid grid-cols-2 gap-2 sm:gap-x-4 sm:gap-y-8">
                {blogs?.map((blog, index) => (
                  <BlogCards data={blog} />
                ))}

                {/* <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards />
                <BlogCards /> */}
                {/* </div> */}
              </div>

              <div className="mt-12 col-span-4 justify-center">
                {/* <div className="flex justify-center gap-3">
                  <GreyButton text="More Blogs" />
                </div> */}
                {/* {blogData?.totalPages > currentPage && (
                  <div className="text-center mt-5 mb-20">
                    <GreyButton
                      onClick={loadMoreBlogs}
                      text={loadingMore ? "Loading..." : "More Blog"}
                    />
                  </div>
                )} */}

                {blogData?.totalPages > currentPage && (
                  <div className="text-center mt-5 mb-20">
                    <GreyButton
                      onClick={loadMoreBlogs}
                      text={loadingMore ? "Loading..." : "More Blog"}
                    />
                  </div>
                )}
              </div>
            </div>
            {/* Sidebar */}
            <div className="col-span-1">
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
                <button className="text-white bg-[#FF8267] px-2 py-2 text-center font-bold font-figtree text-[18px] rounded-sm">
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
                      <span className="font-bold text-lg text-theme">
                        Salon
                      </span>
                      <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                        12
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="flex justify-between px-6 pt-3">
                      <span className="font-bold text-lg text-theme">
                        It Hub
                      </span>
                      <div className="w-[31px] h-[31px] flex justify-center items-center text-[17px] rounded-full bg-theme-light-blue text-theme font-bold">
                        12
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-theme-light-blue mt-14 p-6 rounded-[12px]">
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

              {/* <div className="mt-10 rounded-[12px]">
                <div className="border cmd:flex cmd:ml-14 ml-10 justify-center cmd:w-[70%] w-[75%]  border-theme border-solid py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-8">
                  Featured Business
                </div>
                <NewFeatureBusinessCard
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
                />
              </div> */}

              {/*  */}
              <Sponsored />
              {/*  */}

              {/*  */}
              {!FeaturedAdsLoading && !FeaturedAdsError && (
                <div className="rounded-[12px] mt-5">
                  <div className="border cmd:flex cmd:ml-14 cmd:justify-center cmd:w-[70%] border-theme border-solid py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-4">
                    Featured Ad
                  </div>
                 
                    <FeatureAdCard />
                 
                </div>
              )}

              {/*  */}
            </div>
          </div>
          {/* Advertise Your Business */}
          <div className="section-gap">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>
          {/* Related Posts */}
          {/* <RelatedPosts /> */}
          {/* Free Course & what our users say */}
          <div className="mb-12">
            <CourseInfo />
            <ClientFeedback />
          </div>
          {/* Newsletter */}
          <div className="mb-12">
            <NewsLetterSubscribe />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
