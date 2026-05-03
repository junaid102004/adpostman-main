"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SubHeading from "./SubHeading";
import { Category } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import Skeleton from "react-loading-skeleton";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";

const PopularCategory = () => {
  const [tabs, setTabs] = useState(1);
  const [categories, setCategories] = useState<Category[]>([]);
  // const [totalPages, setTotalPages] = useState<any>();
  const [categoryTab, setCategoryTab] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const {
    data: categoryData,
    loading: categoryLoading,
    error: categoryError,
  } = useFetchApiData<any>({
    url: `category_list_json?query&orderBy=advertisementCount&orderDirection=-1&limit=45&populer=true&${
      categoryTab ? "parent=true" : ""
    }`,
  });

  useEffect(() => {
    if (categoryData) {
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = categoryData.slice(indexOfFirstItem, indexOfLastItem);
      setCategories(currentItems);
    }
  }, [categoryData, currentPage]);

  const totalPages = categoryData ? Math.ceil(categoryData.length / itemsPerPage) : 0;

  const handlePrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));


  return (
    <div className="section-gap custom-container flex flex-col items-center justify-center px-2 xl:px-0">
      <div className="heading-gap-bottom flex flex-col items-center justify-center">
        <div className="mb-4">
          <SubHeading
            text={"How it works"}
            backgroundColor={"#f2f4f8"}
            textColor={"#93979a"}
          />
        </div>
        <h3 className="text-center text-4xl sm:text-5xl lg:text-[44.81px] font-figtree font-extrabold text-theme">
          Popular <span className="text-theme-orange">Categories</span>
        </h3>
        <p className="subHeading-gap-top font-medium text-lg sm:text-[20px] text-theme text-center">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. 
        </p>
      </div>

      <div className="w-full">
        <div className="w-full flex justify-between h-[46px]">
          <div className="w-[160px] xs:w-[250px] md:w-[384px] rounded-lg flex border-[1px] border-[#3a4e5f] overflow-hidden">
            <button
              onClick={() => {
                setCategories([])
                setCategoryTab(true);
                setCurrentPage(1)
              }}
              className={`${
                categoryTab == true
                  ? "bg-theme text-theme-orange"
                  : "bg-[#f2f4f8] text-theme"
              } w-1/2  text-xs xs:text-sm md:text-[17.85px] font-medium px-2`}
            >
              Main Category
            </button>
            <button
              onClick={() => {
                setCategories([])
                setCategoryTab(false);
                setCurrentPage(1)
              }}
              className={`${
                categoryTab == false
                  ? "bg-theme text-theme-orange"
                  : "bg-[#f2f4f8] text-theme"
              } w-1/2  text-xs xs:text-sm md:text-[17.85px] font-medium px-2`}
            >
              Sub Category
            </button>
          </div>

          <Link href="/categories">
            <div className="w-[110px] cxs:w-[150px] h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px] ">
              <span className="flex items-center ml-2 cxs:ml-5 text-center rounded-[4.78px]  w-full h-full text-[12px] cxs:text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                View all
                <div className="flex items-center justify-center  bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-[5px] rotate-[375deg] text-[11.50px]">
                  <b className="relative right-0.5 -rotate-12">
                    <svg
                      width="12"
                      height="10"
                      viewBox="0 0 12 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </b>
                </div>
              </span>
            </div>
          </Link>
        </div>

        {/* CONTENT */}
        <div className="relative w-full sm:h-[250px] lg:h-[300px] xl:h-[379.55px] grid grid-rows-4 sm:grid-rows-2 grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4 mt-16">
          <div className="absolute w-full top-2/4 translate-y-[-100%] cmd:translate-y-[-80%] z-10 flex justify-between mt-4">
            <div className="relative w-full flex justify-between">
              {/* <button
                  ref={prevRef}
                  className="prev-button absolute left-0 xl:translate-x-[-100%] translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group p-2"
                >
                  <svg
                    className="group-hover:stroke-[#FF8267]"
                    width="12"
                    height="10"
                    viewBox="0 0 12 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.35414 9.85403C5.40063 9.80759 5.43751 9.75245 5.46267 9.69175C5.48784 9.63105 5.50079 9.56599 5.50079 9.50028C5.50079 9.43457 5.48784 9.36951 5.46267 9.30881C5.43751 9.24811 5.40063 9.19296 5.35414 9.14653L1.70727 5.50028L11.5004 5.50028C11.633 5.50028 11.7602 5.4476 11.8539 5.35383C11.9477 5.26006 12.0004 5.13289 12.0004 5.00028C12.0004 4.86767 11.9477 4.74049 11.8539 4.64672C11.7602 4.55296 11.633 4.50028 11.5004 4.50028L1.70727 4.50028L5.35414 0.854028C5.44796 0.760207 5.50067 0.63296 5.50067 0.500278C5.50067 0.367596 5.44796 0.240348 5.35414 0.146528C5.26032 0.0527074 5.13308 -2.23385e-07 5.00039 -2.18574e-07C4.86771 -2.13763e-07 4.74046 0.0527075 4.64664 0.146528L0.146643 4.64653C0.100155 4.69296 0.0632758 4.74811 0.0381137 4.80881C0.0129515 4.86951 2.15697e-07 4.93457 2.18569e-07 5.00028C2.21441e-07 5.06599 0.0129516 5.13105 0.0381137 5.19175C0.0632758 5.25245 0.100155 5.30759 0.146644 5.35403L4.64664 9.85403C4.69308 9.90052 4.74822 9.9374 4.80892 9.96256C4.86962 9.98772 4.93469 10.0007 5.00039 10.0007C5.0661 10.0007 5.13116 9.98772 5.19186 9.96256C5.25256 9.9374 5.30771 9.90052 5.35414 9.85403Z"
                      fill="#263238"
                    />
                  </svg>
                </button>
                <button
                  ref={nextRef}
                  className="next-button absolute right-0 xl:translate-x-[100%] translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300  hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group p-2"
                >
                  <svg
                    className="group-hover:stroke-[#FF8267]"
                    width="12"
                    height="10"
                    viewBox="0 0 12 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.64586 9.85403C6.59937 9.80759 6.56249 9.75245 6.53733 9.69175C6.51216 9.63105 6.49921 9.56599 6.49921 9.50028C6.49921 9.43457 6.51216 9.36951 6.53733 9.30881C6.56249 9.24811 6.59937 9.19296 6.64586 9.14653L10.2927 5.50028L0.499607 5.50028C0.366998 5.50028 0.239821 5.4476 0.146053 5.35383C0.052285 5.26006 -0.000393138 5.13289 -0.000393132 5.00028C-0.000393127 4.86767 0.052285 4.74049 0.146053 4.64672C0.239821 4.55296 0.366998 4.50028 0.499607 4.50028L10.2927 4.50028L6.64586 0.854028C6.55204 0.760207 6.49933 0.63296 6.49933 0.500278C6.49933 0.367596 6.55204 0.240348 6.64586 0.146528C6.73968 0.0527074 6.86692 -2.23385e-07 6.99961 -2.18574e-07C7.13229 -2.13763e-07 7.25954 0.0527075 7.35336 0.146528L11.8534 4.64653C11.8998 4.69296 11.9367 4.74811 11.9619 4.80881C11.987 4.86951 12 4.93457 12 5.00028C12 5.06599 11.987 5.13105 11.9619 5.19175C11.9367 5.25245 11.8998 5.30759 11.8534 5.35403L7.35336 9.85403C7.30692 9.90052 7.25178 9.9374 7.19108 9.96256C7.13038 9.98772 7.06531 10.0007 6.99961 10.0007C6.9339 10.0007 6.86884 9.98772 6.80814 9.96256C6.74744 9.9374 6.69229 9.90052 6.64586 9.85403Z"
                      fill="#263238"
                    />
                  </svg>
                </button> */}
            </div>
          </div>
          {categoryLoading ? (
            Array(6)
              .fill(0)
              .map((_, index) => (
                <div
                  key={index}
                  className={`${
                    index % 2 === 0
                      ? "col-span-2"
                      : index % 5 === 0
                      ? "col-span-2"
                      : "row-span-2"
                  } py-2 px-1 sm:py-0 sm:px-0 bg-white rounded-[7.85px] shadow-combined flex items-center justify-center`}
                >
                  <Skeleton height={60} width={60} className="rounded-full" />{" "}
                  <div className="ml-2">
                    <Skeleton width={120} height={20} />
                  </div>
                </div>
              ))
          ) : categoryError ? (
            <div
              className="text-center my-10 text-gray-400"
              aria-live="assertive"
              role="alert"
            >
              {categoryError}
            </div>
          ) : (
            categories?.map((category, index) => (
              <div
                key={index}
                className={`${
                  index % 2 === 0
                    ? "col-span-2"
                    : index % 5 === 0
                    ? "col-span-2"
                    : "row-span-2"
                } py-2 px-1 sm:py-0 sm:px-0 bg-white rounded-[7.85px] shadow-combined flex ${
                  index % 2 === 0
                    ? "items-center justify-evenly"
                    : index % 5 === 0
                    ? "items-center justify-evenly"
                    : "flex-col items-center justify-around text-center"
                } leading-[28.12px] tracking-[-1px]`}
              >
                <div className="w-[30px] xs:w-[40px] sm:w-[50px] md:w-[60px] cmd:w-auto">
                  <Link href={`/categories/${category.name}`}>
                    <img
                      src={"/images/maincatgimg1.svg"}
                      className="w-full"
                      alt={category.name}
                    />
                  </Link>
                </div>
                <div>
                  <Link href={`/categories/${category.name}`}>
                    <h4 className="max-w-[142px] mx-2 md:mx-0 font-medium text-[10px] xs:text-xs sm:text-base lg:text-[22.49px] text-theme">
                      {category.name}
                    </h4>
                  </Link>
                </div>
              </div>
            ))
          )}
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className=" flex justify-center items-center absolute top-0 xl:top-[50%] translate-y-[-125%] xl:translate-y-[-50%] translate-x-[-130%] xl:translate-x-[-115%] 2xl:translate-x-[-125%] right-1 xl:left-0 z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
          >
            <svg
              className="group-hover:stroke-[#FF8267]"
              width="12"
              height="10"
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.35414 9.85403C5.40063 9.80759 5.43751 9.75245 5.46267 9.69175C5.48784 9.63105 5.50079 9.56599 5.50079 9.50028C5.50079 9.43457 5.48784 9.36951 5.46267 9.30881C5.43751 9.24811 5.40063 9.19296 5.35414 9.14653L1.70727 5.50028L11.5004 5.50028C11.633 5.50028 11.7602 5.4476 11.8539 5.35383C11.9477 5.26006 12.0004 5.13289 12.0004 5.00028C12.0004 4.86767 11.9477 4.74049 11.8539 4.64672C11.7602 4.55296 11.633 4.50028 11.5004 4.50028L1.70727 4.50028L5.35414 0.854028C5.44796 0.760207 5.50067 0.63296 5.50067 0.500278C5.50067 0.367596 5.44796 0.240348 5.35414 0.146528C5.26032 0.0527074 5.13308 -2.23385e-07 5.00039 -2.18574e-07C4.86771 -2.13763e-07 4.74046 0.0527075 4.64664 0.146528L0.146643 4.64653C0.100155 4.69296 0.0632758 4.74811 0.0381137 4.80881C0.0129515 4.86951 2.15697e-07 4.93457 2.18569e-07 5.00028C2.21441e-07 5.06599 0.0129516 5.13105 0.0381137 5.19175C0.0632758 5.25245 0.100155 5.30759 0.146644 5.35403L4.64664 9.85403C4.69308 9.90052 4.74822 9.9374 4.80892 9.96256C4.86962 9.98772 4.93469 10.0007 5.00039 10.0007C5.0661 10.0007 5.13116 9.98772 5.19186 9.96256C5.25256 9.9374 5.30771 9.90052 5.35414 9.85403Z"
                fill="#263238"
              />
            </svg>
          </button>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="flex justify-center items-center absolute top-0 xl:top-[50%] translate-y-[-125%] xl:translate-y-[-50%] xl:translate-x-[115%] 2xl:translate-x-[125%] right-1 xl:right-0 z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
          >
            <svg
              className="group-hover:stroke-[#FF8267]"
              width="12"
              height="10"
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.64586 9.85403C6.59937 9.80759 6.56249 9.75245 6.53733 9.69175C6.51216 9.63105 6.49921 9.56599 6.49921 9.50028C6.49921 9.43457 6.51216 9.36951 6.53733 9.30881C6.56249 9.24811 6.59937 9.19296 6.64586 9.14653L10.2927 5.50028L0.499607 5.50028C0.366998 5.50028 0.239821 5.4476 0.146053 5.35383C0.052285 5.26006 -0.000393138 5.13289 -0.000393132 5.00028C-0.000393127 4.86767 0.052285 4.74049 0.146053 4.64672C0.239821 4.55296 0.366998 4.50028 0.499607 4.50028L10.2927 4.50028L6.64586 0.854028C6.55204 0.760207 6.49933 0.63296 6.49933 0.500278C6.49933 0.367596 6.55204 0.240348 6.64586 0.146528C6.73968 0.0527074 6.86692 -2.23385e-07 6.99961 -2.18574e-07C7.13229 -2.13763e-07 7.25954 0.0527075 7.35336 0.146528L11.8534 4.64653C11.8998 4.69296 11.9367 4.74811 11.9619 4.80881C11.987 4.86951 12 4.93457 12 5.00028C12 5.06599 11.987 5.13105 11.9619 5.19175C11.9367 5.25245 11.8998 5.30759 11.8534 5.35403L7.35336 9.85403C7.30692 9.90052 7.25178 9.9374 7.19108 9.96256C7.13038 9.98772 7.06531 10.0007 6.99961 10.0007C6.9339 10.0007 6.86884 9.98772 6.80814 9.96256C6.74744 9.9374 6.69229 9.90052 6.64586 9.85403Z"
                fill="#263238"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularCategory;
