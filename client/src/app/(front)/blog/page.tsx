"use client";

import React, { useEffect, useState } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import SearchBox from "@/components/common/SearchBox";
import GreyButton from "@/components/common/GreyButton";
import Sponsored from "@/components/common/Sponsored";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import TagsListButton from "@/components/common/TagsListButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import BlogCards from "./BlogCards";
import { Business } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import useFetchApiData from "@/hooks/useFetchApiData";
import BlogMainCards from "./BlogMainCards";
import { pageAPI } from "@/constant/common";
import SponsoredBusiness from "@/components/common/SponsoredBusiness";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import BlogsTagsListButton from "@/components/common/BlogsTags";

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

const page: React.FC = () => {
  const [tabs, setTabs] = useState("Latest");
  const [inputValue, setInputValue] = useState<string>("");
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [blogs, setBlogs] = useState<any>([]);
  const [loadingMore, setLoadingMore] = useState(false);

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

  const {
    data: catgData,
    error,
    loading: load,
    isActive,
  } = useFetchApiData<any>({ url: "category?parent=true" });

  const {
    data: blogData,
    error: blogError,
    loading: Loading,
  } = useFetchApiData<any>({
    url: categoryId
      ? `blog-datatable/${categoryId}?limit=10&pageNo=${currentPage}`
      : `blog-datatable?limit=1&pageNo=${currentPage}`,
  });
  const {
    data: articleData,
    error: articleError,
    loading: articleLoading,
  } = useFetchApiData<any>({
    url: 
       `populer_artical_list?limit=10&pageNo=${currentPage}`,
  });
  
  const handleTabChange = (category: any) => {
    setTabs(category.name);
    setCategoryId(category.id);
  };

  useEffect(() => {
    if (blogError) {
      console.error("Error fetching blog data:", blogError);
    }
  }, [blogError]);

  useEffect(() => {
    if (blogData && blogData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setBlogs(blogData.record);
      } else {
        // Append new data for subsequent pages
        setBlogs((prevBlogs: any) => [...prevBlogs, ...blogData.record]);
      }
    }
  }, [blogData]);

 
  const loadMoreBlogs = async () => {
    if (!loadingMore && blogData.totalPages > currentPage) {
      setLoadingMore(true);

      // Append new data while keeping the old data
      // setBlogs((prevBlogs:any) => [...prevBlogs]);

      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.blog2} />

      <div className="custom-container mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
          <div className="mb-5">
            <SubHeading
              text={`How it works`}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Adpostman <span className="text-theme-orange">Blog</span>
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. 
          </p>
          <SearchBox placeholder="Search our Blog" />
        </div>

        <div className="w-full">
          <div className="flex gap-2 section-gap lg:gap-[23px] items-start pb-4 px-2 overflow-x-auto">
            <button
              onClick={() => {
                setTabs("Latest");
                setCategoryId(null);
              }}
              className={`${
                tabs == "Latest"
                  ? "bg-theme text-theme-orange"
                  : "bg-[#f2f4f8] text-theme"
              }  text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-3.5 md:px-5 py-[8px]`}
            >
              Latest
            </button>
            {error ? (
              <>{error}</>
            ) : loading ? (
              <div className="pt-2">Loading...</div>
            ) : (
              catgData?.map((category: any, index: number) => (
                <div key={index}>
                  <button
                    onClick={() => {
                      handleTabChange(category);
                      setCurrentPage(1);
                    }}
                    className={`${
                      tabs === category.name
                        ? "bg-theme text-theme-orange"
                        : "bg-[#f2f4f8] text-theme"
                    }  text-xs md:text-sm whitespace-nowrap lg:text-[20px] font-medium rounded-[7px] px-3.5 md:px-5 py-[8px]`}
                  >
                    {category.name}
                  </button>
                </div>
              ))
            )}

            {/* <button
              onClick={() => {
                setTabs("latest");
              }}
              className={`${
                tabs == "latest"
                  ? "bg-theme text-theme-orange"
                  : "bg-[#f2f4f8] text-theme"
              }  text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-3.5 md:px-5 py-[8px]`}
            >
              Latest
            </button> */}
            {/* <button
              onClick={() => {
                setTabs("india");
              }}
              className={`${
                tabs == "india"
                  ? "bg-theme text-theme-orange"
                  : "bg-[#f2f4f8] text-theme"
              }  text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-3.5 md:px-5 py-[8px]`}
            >
              India
            </button> */}
          </div>
        </div>

        <div className="grid section-gap md:grid-cols-3 grid-cols-1 gap-4 mt-12 mx-4 md:mx-3">
          <div className="md:col-span-2 col-span-1">
            <div className="flex flex-col  lg:justify-center items-center gap-4 xl:gap-0">
              {blogs?.map((blog: any, index: number) =>
                index == 0 ? <BlogMainCards data={blog} /> : ""
              )}
              <div className="w-full grid grid-cols-2 gap-2 sm:gap-x-4 sm:gap-y-8 mt-[40px]">
                {blogs?.map((blog: any, index: number) =>
                  index > 0 ? <BlogCards data={blog} /> : ""
                )}
              </div>
            </div>
            {/* "Load More" button */}
            {blogData?.totalPages > currentPage && (
              <div className="text-center mt-5 mb-20">
                <GreyButton
                  onClick={loadMoreBlogs}
                  text={loadingMore ? "Loading..." : "More Blog"}
                />
              </div>
            )}

            {/*  */}
            <NewsLetterSubscribe />
            {/*  */}
          </div>

          <div className="col-span-1">
            <div className="bg-theme-light-blue p-6 rounded-[12px]">
              <div className="border border-theme text-theme border-solid px-4 py-2 text-center font-bold font-figtree text-[18px] rounded-lg">
                Popular Articles
              </div>

              <ul className="py-4">
                {articleLoading ? (
                  <div className="text-center">Popular Articles Loading...</div>
                ) : articleError ? (
                  <div className="text-center text-red-500">{articleError}</div>
                ) : !articleData?.logo ? (
                  articleData?.record?.length > 0 ? (
                    articleData.record.map((article: any, index: number) => (
                      <li
                        key={index}
                        className="my-6 pb-2 border-b border-[#DADCDE]"
                      >
                        <div className="mb-2 font-semibold text-[12px] text-[#6E6D6D] bg-white w-[42.66px] py-0.5 text-center rounded-[2px]">
                          {article?.category?.name}
                        </div>
                        <h4 className="font-figtree font-bold text-theme text-[18px]">
                          {article?.sort_description}
                        </h4>
                      </li>
                    ))
                  ) : (
                    <div className="text-center">
                      No popular articles available here
                    </div>
                  )
                ) : null}
              </ul>
            </div>
            {/*  */}
            <Sponsored />
            {/*  */}

            {/*  */}
            <div className="bg-theme-light-blue p-6 rounded-[12px]">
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
              {blogData?.record?.length > 0 &&
                blogData.record.map((blog: any, index: number) =>
                  blog.tags?.length > 0 ? (
                    <BlogsTagsListButton key={index} tags={blog.tags} />
                  ) : null
                )}
            </div>
            {/*  */}

            {/*  */}
            <div className="rounded-[12px] mt-6">
              <div className="border border-theme text-theme border-solid px-4 py-2 text-center font-bold font-figtree text-[18px] rounded-lg mb-1">
                Featured Business
              </div>
              <SponsoredBusiness businesses={featureBusinesses} />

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
            </div>
            {/*  */}

            {/*  */}
            <Sponsored />
            {/*  */}

            {/*  */}
            <div className=" rounded-[12px]">
              <div className="mt-4 border border-theme text-theme border-solid px-4 py-2 text-center font-bold font-figtree text-[18px] rounded-lg mb-8">
                Featured Ad
              </div>
              <FeatureAdCard />
            </div>
            {/*  */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
