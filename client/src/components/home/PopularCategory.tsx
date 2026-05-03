import React, { useEffect, useState } from "react";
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
  const [categoryTab, setCategoryTab] = useState(true); // Main category or subcategory
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const {
    data: categoryData,
    loading: categoryLoading,
    error: categoryError,
  } = useFetchApiData<any>({
    url: `category_list_json?query&orderBy=advertisementCount&orderDirection=-1&limit=45&populer=true&${
      categoryTab ? "parent=true" : "subcategory=true"
    }`,
  });

  // Update categories when category data or currentPage changes
  useEffect(() => {
    if (categoryData) {
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = categoryData.slice(indexOfFirstItem, indexOfLastItem);
      setCategories(currentItems);
    }
  }, [categoryData, currentPage]);

  // Update the total pages whenever categoryData changes
  const totalPages = categoryData ? Math.ceil(categoryData.length / itemsPerPage) : 0;

  // Tab change logic
  const handleTabChange = (tab: boolean) => {
    // setCategories([]); // Clear previous categories
    setCategoryTab(tab); // Set the selected tab
    setCurrentPage(1); // Reset to the first page when tab changes
  };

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
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      <div className="w-full">
        <div className="w-full flex justify-between h-[46px]">
          <div className="w-[160px] xs:w-[250px] md:w-[384px] rounded-lg flex border-[1px] border-[#3a4e5f] overflow-hidden">
            <button
              onClick={() => handleTabChange(true)}
              className={`${
                categoryTab ? "bg-theme text-theme-orange" : "bg-[#f2f4f8] text-theme"
              } w-1/2 text-xs xs:text-sm md:text-[17.85px] font-medium px-2`}
            >
              Main Category
            </button>
            <button
              onClick={() => handleTabChange(false)}
              className={`${
                !categoryTab ? "bg-theme text-theme-orange" : "bg-[#f2f4f8] text-theme"
              } w-1/2 text-xs xs:text-sm md:text-[17.85px] font-medium px-2`}
            >
              Sub Category
            </button>
          </div>

          <Link href="/categories">
            <div className="w-[110px] cxs:w-[150px] h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px]">
              <span className="flex items-center ml-2 cxs:ml-5 text-center rounded-[4.78px] w-full h-full text-[12px] cxs:text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                View all
                <div className="flex items-center justify-center bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-[5px] rotate-[375deg] text-[11.50px]">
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
          {categoryLoading ? (
            Array(6)
              .fill(0)
              .map((_, index) => (
                <div
                  key={index}
                  className={`${
                    index % 2 === 0 ? "col-span-2" : "row-span-2"
                  } py-2 px-1 sm:py-0 sm:px-0 bg-white rounded-[7.85px] shadow-combined flex items-center justify-center`}
                >
                  <Skeleton height={60} width={60} className="rounded-full" />{" "}
                  <div className="ml-2">
                    <Skeleton width={120} height={20} />
                  </div>
                </div>
              ))
          ) : categoryError ? (
            <div className="text-center my-10 text-gray-400">{categoryError}</div>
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
                    : "flex-col items-center justify-around text-center"
                }`}
              >
                <div className="w-[30px] xs:w-[40px] sm:w-[50px] md:w-[60px] cmd:w-auto">
                  
                <Link href={`/categories/${categoryTab}?/${category?.id}`}>
                    <img
                      src={"/images/maincatgimg1.svg"}
                      className="w-full"
                      alt={category.name}
                    />
                  </Link>
                </div>
                <div>
                  {/* <Link href={`/categories/${category.name}`}> */}
                  
                  <Link href={`/categories/${categoryTab}?/${category?.id}`}>
                    <h4 className="max-w-[142px] mx-2 md:mx-0 font-medium text-[10px] xs:text-xs sm:text-base lg:text-[22.49px] text-theme">
                      {category.name}
                    </h4>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
        {/* Pagination buttons */}
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className=" ... prev-button-class"
        >
          {/* Prev button icon */}
        </button>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className=" ... next-button-class"
        >
          {/* Next button icon */}
        </button>
      </div>
    </div>
  );
};

export default PopularCategory;
