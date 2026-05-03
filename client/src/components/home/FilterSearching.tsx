"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import SubHeading from "./SubHeading";
import AxiosHelper from "@/helper/AxiosHelper";
import CustomSelect from "@/components/inputFields/CustomSelect";
import { Dialog, DialogPanel } from "@headlessui/react";
import { debounce } from "lodash";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";

interface FilterProps {
  filterShow?: boolean;
  onSearch?: (searchParams: SearchParams) => void;
  handleKeyword?: (search: string) => void;
  handleCategory?: (search: number | null) => void;
  handleLocation?: (search: number | null) => void;
}

interface CategoryProps {
  id: number;
  name: string;
}

interface LocationProps {
  country_id: number;
  id: number;
  name: string;
}

interface SearchParams {
  keyword: string;
  category: number | null;
  location: number | null;
}

const FilterSearching: React.FC<FilterProps> = ({
  filterShow = false,
  onSearch,
  handleKeyword,
  handleCategory,
  handleLocation,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [activeTab, setActiveTab] = useState<"ads" | "business">("ads");
  const [categories, setCategories] = useState<CategoryProps[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [locations, setLocations] = useState<LocationProps[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const [selectedCountryName, setSelectedCountryName] = useState<string>("");
  const [states, setStates] = useState<LocationProps[]>([]);
  const [selectedState, setSelectedState] = useState<number | null>(null);
  const [selectedStateName, setSelectedStateName] = useState<number | null>(
    null
  );
  const [cities, setCities] = useState<LocationProps[]>([]);
  const [selectedCity, setSelectedCity] = useState<number | null>(null);
  const [selectedCityName, setSelectedCityName] = useState<number | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedModal, setSelectedModal] = useState("");
  const [keyword, setKeyword] = useState("");

  const [subCategories, setSubCategories] = useState<CategoryProps[]>([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState<number | null>(
    null
  );
  const [selectedSubCategoryName, setSelectedSubCategoryName] = useState<
    number | null
  >(null);
  const [subSubCategories, setSubSubCategories] = useState<CategoryProps[]>([]);
  const [selectedSubSubCategory, setSelectedSubSubCategory] = useState<
    number | null
  >(null);
  const [selectedSubSubCategoryName, setSelectedSubSubCategoryName] = useState<
    number | null
  >(null);

  const fetchData = useCallback(
    async (url: string, setter: React.Dispatch<React.SetStateAction<any>>) => {
      try {
        const response = await AxiosHelper.getData(url);
        setter(response.data?.data || []);
      } catch (error) {
        console.error(`Error fetching data from ${url}:`, error);
        setError(`Failed to fetch data. Please try again.`);
      }
    },
    []
  );

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      setError(null);
      try {
        await Promise.all([
          fetchData("category", setCategories),
          fetchData("country-list", setLocations),
        ]);
      } catch (error) {
        setError("Failed to load initial data. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [fetchData]);

  useEffect(() => {
    if (selectedCountry) {
      fetchData(`state-list/${selectedCountry}`, setStates);
    }
  }, [selectedCountry, fetchData]);

  useEffect(() => {
    if (selectedState) {
      fetchData(`city-list/${selectedState}`, setCities);
    }
  }, [selectedState, fetchData]);

  useEffect(() => {
    if (selectedCategory) {
      fetchData(`category/${selectedCategory}`, setSubCategories);
    }
  }, [selectedCategory, fetchData]);

  useEffect(() => {
    if (selectedSubCategory) {
      fetchData(`category/${selectedSubCategory}`, setSubSubCategories);
    }
  }, [selectedSubCategory, fetchData]);

  const debouncedHandleKeyword = useCallback(
    debounce((value: string) => {
      if (handleKeyword) {
        handleKeyword(value);
      }
    }, 300),
    [handleKeyword]
  );

  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setKeyword(value);
    debouncedHandleKeyword(value);
  };

  const openModal = useCallback(
    (event: React.MouseEvent, modalType: string) => {
      setSelectedModal(modalType);
      setIsModalOpen(true);
    },
    []
  );

  const handleSearch = useCallback(() => {
    if (onSearch) {
      const searchParams: SearchParams = {
        keyword,
        category:
          selectedSubSubCategory || selectedSubCategory || selectedCategory,
        location: selectedCity || selectedState || selectedCountry,
      };
      onSearch(searchParams);
    }
  }, [
    keyword,
    selectedSubSubCategory,
    selectedSubCategory,
    selectedCategory,
    selectedCity,
    selectedState,
    selectedCountry,
    onSearch,
  ]);

  const memoizedLocations = useMemo(() => {
    if (!Array.isArray(locations)) return []; // Ensure locations is an array
    return locations
      .filter((location) => location.id && location.name)
      .map((location) => ({
        value: location.id,
        label: location.name,
      }));
  }, [locations]);

  const memoizedCategories = useMemo(() => {
    if (!Array.isArray(categories)) return [];
    return categories
      ?.filter((category) => category.id && category.name)
      .map((category) => ({
        value: category.id,
        label: category.name,
      }));
  }, [categories]);

  if (loading) {
    return (
      <div className="text-center my-10" aria-live="polite" role="status">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="text-center my-10 text-red-500"
        aria-live="assertive"
        role="alert"
      >
        {error}
      </div>
    );
  }

  return (
    <div className="section-gap custom-container flex flex-col items-center justify-center px-0.5 xs:px-0">
      <div className="w-full flex flex-col justify-center items-center">
        <div className="mb-5">
          <SubHeading
            text={"How it works?"}
            backgroundColor={"#f2f4f8"}
            textColor={"#93979a"}
          />
        </div>
        <h3 className="text-center text-3xl sm:text-5xl lg:text-[44.81px] font-figtree font-extrabold italic text-theme">
          Your <span className="text-theme-orange">Search </span>
          ends here
        </h3>
        <p className="subHeading-gap-top font-medium text-base sm:text-[20px] text-theme text-center px-0.5 md:px-0 font-lexend">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
      </div>

      <div
        className={`${
          filterShow ? "mt-[120px]" : "mt-[80px]"
        } mx-2 relative max-w-[1142px] px-5 xl:px-0 w-full`}
      >
        {filterShow && (
          <div className="absolute z-10 left-[50%] translate-x-[-50%] bottom-[108%] lg:bottom-[113%] flex space-x-[10px] xs:space-x-[18px]">
            <button
              className={`py-1 sm:py-2 px-2.5 sm:px-0 w-[150px] sm:w-[216px] font-lexend ${
                activeTab === "ads"
                  ? "bg-theme text-theme-orange relative z-10 after:absolute after:z-0 after:w-[15px] after:h-[15px] after:rotate-45 after:top-[85%] after:left-[50%] after:translate-x-[-50%] after:bg-theme"
                  : "text-theme bg-[#f2f4f8] border border-[#FF8267]"
              } rounded-[7px]  text-[14px] sm:text-[17.85px] font-medium`}
              onClick={() => setActiveTab("ads")}
            >
              Looking for Ads
            </button>
            <button
              className={`py-1 sm:py-2 px-2.5 sm:px-0 w-[150px] sm:w-[216px] font-lexend ${
                activeTab === "business"
                  ? "bg-theme text-theme-orange relative z-10 after:absolute after:z-0 after:w-[15px] after:h-[15px] after:rotate-45 after:top-[85%] after:left-[50%] after:translate-x-[-50%] after:bg-theme"
                  : "text-theme bg-[#f2f4f8] border border-[#FF8267]"
              } rounded-[7px] text-[14px]  sm:text-[17.85px] font-medium`}
              onClick={() => setActiveTab("business")}
            >
              Looking for Business
            </button>
          </div>
        )}
        <div className="rounded-tl-8 rounded-bl-8 ">
          <div className="bg-[#f2f4f8] py-4 px-2 sm:px-5 rounded-br-xl  rounded-tr-xl sm:rounded-br-full sm:rounded-tr-full  flex flex-col items-center lg:flex-row space-x-4 space-y-4 lg:space-y-0 border-[0.5px]  border-[##B5BABE]">
            <div className="flex items-center gap-2 cmd:gap-0 w-full flex-wrap cmd:flex-nowrap ">
              <div className="w-full grid grid-cols-12 grid-flow-row sm:flex gap-2 sm:gap-0 sm:space-x-1 lg:space-x-5 pr-1 lg:pr-5">
                <div className="custom-dropdown col-span-6 flex items-center bg-white rounded rounded-r-full sm:rounded-r-[4px] shadow-sm border border-[#E1E1E1] w-full sm:w-1/3 relative">
                  <div className="mr-1 lg:mr-2 xl:mr-3 bg-white absolute z-20 top-[50%] translate-y-[-50%] left-[9px]">
                    <svg
                      width="36"
                      height="37"
                      viewBox="0 0 36 37"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        y="0.125977"
                        width="36"
                        height="36"
                        rx="2"
                        fill="#F2F4F8"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M17.5256 8.12598C19.7867 8.12598 21.9553 9.02204 23.5541 10.617C25.153 12.212 26.0512 14.3753 26.0512 16.631C26.0512 19.5359 24.4636 21.9136 22.7906 23.6193C21.9547 24.4621 21.0427 25.2264 20.0662 25.9024L19.6627 26.1765L19.4732 26.3022L19.1161 26.529L18.7978 26.7227L18.4037 26.9514C18.1361 27.1033 17.8335 27.1832 17.5256 27.1832C17.2177 27.1832 16.9151 27.1033 16.6475 26.9514L16.2534 26.7227L15.7608 26.4203L15.5789 26.3022L15.1905 26.0442C14.1371 25.3329 13.1558 24.5207 12.2606 23.6193C10.5877 21.9126 9 19.5359 9 16.631C9 14.3753 9.89823 12.212 11.4971 10.617C13.096 9.02204 15.2645 8.12598 17.5256 8.12598ZM17.5256 10.016C15.7669 10.016 14.0803 10.7129 12.8368 11.9535C11.5932 13.194 10.8946 14.8766 10.8946 16.631C10.8946 18.8253 12.0995 20.7512 13.6142 22.2972C14.2656 22.9549 14.9696 23.5585 15.7191 24.1022L16.153 24.4103C16.2932 24.5076 16.4277 24.5983 16.5575 24.6824L16.9269 24.9187L17.2518 25.1162L17.5256 25.2759L17.9566 25.0217L18.3043 24.8043C18.489 24.6871 18.6879 24.5558 18.8982 24.4103L19.3321 24.1022C20.0816 23.5585 20.7856 22.9549 21.437 22.2972C22.9517 20.7522 24.1566 18.8253 24.1566 16.631C24.1566 14.8766 23.458 13.194 22.2144 11.9535C20.9709 10.7129 19.2843 10.016 17.5256 10.016ZM17.5256 12.851C18.5306 12.851 19.4943 13.2492 20.2049 13.9581C20.9155 14.667 21.3148 15.6285 21.3148 16.631C21.3148 17.6335 20.9155 18.595 20.2049 19.3039C19.4943 20.0128 18.5306 20.411 17.5256 20.411C16.5207 20.411 15.5569 20.0128 14.8463 19.3039C14.1357 18.595 13.7364 17.6335 13.7364 16.631C13.7364 15.6285 14.1357 14.667 14.8463 13.9581C15.5569 13.2492 16.5207 12.851 17.5256 12.851ZM17.5256 14.741C17.0231 14.741 16.5412 14.9401 16.1859 15.2946C15.8306 15.649 15.631 16.1297 15.631 16.631C15.631 17.1323 15.8306 17.613 16.1859 17.9674C16.5412 18.3219 17.0231 18.521 17.5256 18.521C18.0281 18.521 18.51 18.3219 18.8653 17.9674C19.2206 17.613 19.4202 17.1323 19.4202 16.631C19.4202 16.1297 19.2206 15.649 18.8653 15.2946C18.51 14.9401 18.0281 14.741 17.5256 14.741Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </div>
                  <CustomSelect
                    options={memoizedLocations || []}
                    optionDisable={true}
                    textClass="font-bold text-xs sm:text-[15.04px] text-theme pl-[42px] xs:pl-12 sm:pl-[42px] lg:pl-12"
                    parentClass="py-[14px] sm:py-[8px] px-[6px] sm:px-[9px]"
                    onlyPlaceholderShow={true}
                    placeholder={
                      [
                        selectedCountryName ? selectedCountryName : "",
                        selectedStateName ? "> " + selectedStateName : "",
                        selectedCityName ? " > " + selectedCityName : "",
                      ]
                        .filter(Boolean)
                        .join(" ") || "Location"
                    }
                    onClick={() => {
                      setIsModalOpen(true);
                      setSelectedModal("location");
                    }}
                    // onChange={(option: any) => {
                    //   setSelectedCountry(option?.value);
                    //   setSelectedCountryName(option?.label);
                    //   setIsModalOpen(true);
                    //   setSelectedModal("location");
                    // }}
                  />
                </div>
                <div className="custom-dropdown col-span-6 flex items-center bg-white rounded rounded-r-full sm:rounded-r-[4px] shadow-sm border border-[#E1E1E1] w-full sm:w-1/3 relative">
                  <div className="mr-1 lg:mr-2 xl:mr-3 bg-white absolute z-20 top-[50%] translate-y-[-50%] left-[9px]">
                    <svg
                      width="36"
                      height="37"
                      viewBox="0 0 36 37"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        y="0.125977"
                        width="36"
                        height="36"
                        rx="2"
                        fill="#F2F4F8"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M17.5256 8.12598C19.7867 8.12598 21.9553 9.02204 23.5541 10.617C25.153 12.212 26.0512 14.3753 26.0512 16.631C26.0512 19.5359 24.4636 21.9136 22.7906 23.6193C21.9547 24.4621 21.0427 25.2264 20.0662 25.9024L19.6627 26.1765L19.4732 26.3022L19.1161 26.529L18.7978 26.7227L18.4037 26.9514C18.1361 27.1033 17.8335 27.1832 17.5256 27.1832C17.2177 27.1832 16.9151 27.1033 16.6475 26.9514L16.2534 26.7227L15.7608 26.4203L15.5789 26.3022L15.1905 26.0442C14.1371 25.3329 13.1558 24.5207 12.2606 23.6193C10.5877 21.9126 9 19.5359 9 16.631C9 14.3753 9.89823 12.212 11.4971 10.617C13.096 9.02204 15.2645 8.12598 17.5256 8.12598ZM17.5256 10.016C15.7669 10.016 14.0803 10.7129 12.8368 11.9535C11.5932 13.194 10.8946 14.8766 10.8946 16.631C10.8946 18.8253 12.0995 20.7512 13.6142 22.2972C14.2656 22.9549 14.9696 23.5585 15.7191 24.1022L16.153 24.4103C16.2932 24.5076 16.4277 24.5983 16.5575 24.6824L16.9269 24.9187L17.2518 25.1162L17.5256 25.2759L17.9566 25.0217L18.3043 24.8043C18.489 24.6871 18.6879 24.5558 18.8982 24.4103L19.3321 24.1022C20.0816 23.5585 20.7856 22.9549 21.437 22.2972C22.9517 20.7522 24.1566 18.8253 24.1566 16.631C24.1566 14.8766 23.458 13.194 22.2144 11.9535C20.9709 10.7129 19.2843 10.016 17.5256 10.016ZM17.5256 12.851C18.5306 12.851 19.4943 13.2492 20.2049 13.9581C20.9155 14.667 21.3148 15.6285 21.3148 16.631C21.3148 17.6335 20.9155 18.595 20.2049 19.3039C19.4943 20.0128 18.5306 20.411 17.5256 20.411C16.5207 20.411 15.5569 20.0128 14.8463 19.3039C14.1357 18.595 13.7364 17.6335 13.7364 16.631C13.7364 15.6285 14.1357 14.667 14.8463 13.9581C15.5569 13.2492 16.5207 12.851 17.5256 12.851ZM17.5256 14.741C17.0231 14.741 16.5412 14.9401 16.1859 15.2946C15.8306 15.649 15.631 16.1297 15.631 16.631C15.631 17.1323 15.8306 17.613 16.1859 17.9674C16.5412 18.3219 17.0231 18.521 17.5256 18.521C18.0281 18.521 18.51 18.3219 18.8653 17.9674C19.2206 17.613 19.4202 17.1323 19.4202 16.631C19.4202 16.1297 19.2206 15.649 18.8653 15.2946C18.51 14.9401 18.0281 14.741 17.5256 14.741Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </div>
                  <CustomSelect
                    options={memoizedCategories || []}
                    optionDisable={true}
                    textClass="font-bold text-xs sm:text-[15.04px] text-theme pl-[42px] xs:pl-12 sm:pl-[42px] lg:pl-12"
                    parentClass="py-[14px] sm:py-[8px] px-[6px] sm:px-[9px]"
                    onlyPlaceholderShow={true}
                    placeholder={
                      [
                        selectedCategoryName ? selectedCategoryName : "",
                        selectedSubCategoryName
                          ? "> " + selectedSubCategoryName
                          : "",
                        selectedSubSubCategoryName
                          ? " > " + selectedSubSubCategoryName
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ") || "Category"
                    }
                    onClick={() => {
                      setIsModalOpen(true);
                      setSelectedModal("category");
                    }}
                    // onChange={(option: any) => {
                    //   setSelectedCategoryName(option?.label);
                    //   setSelectedCategory(option?.value);
                    //   setIsModalOpen(true);
                    //   setSelectedModal("category");
                    // }}
                  />
                </div>
                <div className="col-span-12 flex justify-start items-center bg-white  py-[8px] px-[9px] rounded sm:rounded-r-full cmd:rounded-r-[4px] shadow-sm border border-[#E1E1E1] w-full sm:w-1/3 relative">
                  <div className="mr-1 lg:mr-2 xl:mr-3">
                    <svg
                      width="36"
                      height="37"
                      viewBox="0 0 36 37"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        y="0.125977"
                        width="36"
                        height="36"
                        rx="2"
                        fill="#F2F4F8"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M17.5256 8.12598C19.7867 8.12598 21.9553 9.02204 23.5541 10.617C25.153 12.212 26.0512 14.3753 26.0512 16.631C26.0512 19.5359 24.4636 21.9136 22.7906 23.6193C21.9547 24.4621 21.0427 25.2264 20.0662 25.9024L19.6627 26.1765L19.4732 26.3022L19.1161 26.529L18.7978 26.7227L18.4037 26.9514C18.1361 27.1033 17.8335 27.1832 17.5256 27.1832C17.2177 27.1832 16.9151 27.1033 16.6475 26.9514L16.2534 26.7227L15.7608 26.4203L15.5789 26.3022L15.1905 26.0442C14.1371 25.3329 13.1558 24.5207 12.2606 23.6193C10.5877 21.9126 9 19.5359 9 16.631C9 14.3753 9.89823 12.212 11.4971 10.617C13.096 9.02204 15.2645 8.12598 17.5256 8.12598ZM17.5256 10.016C15.7669 10.016 14.0803 10.7129 12.8368 11.9535C11.5932 13.194 10.8946 14.8766 10.8946 16.631C10.8946 18.8253 12.0995 20.7512 13.6142 22.2972C14.2656 22.9549 14.9696 23.5585 15.7191 24.1022L16.153 24.4103C16.2932 24.5076 16.4277 24.5983 16.5575 24.6824L16.9269 24.9187L17.2518 25.1162L17.5256 25.2759L17.9566 25.0217L18.3043 24.8043C18.489 24.6871 18.6879 24.5558 18.8982 24.4103L19.3321 24.1022C20.0816 23.5585 20.7856 22.9549 21.437 22.2972C22.9517 20.7522 24.1566 18.8253 24.1566 16.631C24.1566 14.8766 23.458 13.194 22.2144 11.9535C20.9709 10.7129 19.2843 10.016 17.5256 10.016ZM17.5256 12.851C18.5306 12.851 19.4943 13.2492 20.2049 13.9581C20.9155 14.667 21.3148 15.6285 21.3148 16.631C21.3148 17.6335 20.9155 18.595 20.2049 19.3039C19.4943 20.0128 18.5306 20.411 17.5256 20.411C16.5207 20.411 15.5569 20.0128 14.8463 19.3039C14.1357 18.595 13.7364 17.6335 13.7364 16.631C13.7364 15.6285 14.1357 14.667 14.8463 13.9581C15.5569 13.2492 16.5207 12.851 17.5256 12.851ZM17.5256 14.741C17.0231 14.741 16.5412 14.9401 16.1859 15.2946C15.8306 15.649 15.631 16.1297 15.631 16.631C15.631 17.1323 15.8306 17.613 16.1859 17.9674C16.5412 18.3219 17.0231 18.521 17.5256 18.521C18.0281 18.521 18.51 18.3219 18.8653 17.9674C19.2206 17.613 19.4202 17.1323 19.4202 16.631C19.4202 16.1297 19.2206 15.649 18.8653 15.2946C18.51 14.9401 18.0281 14.741 17.5256 14.741Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="keyword"
                    id="search-keyword"
                    placeholder="Keyword"
                    className="w-full placeholder:text-theme bg-transparent focus:outline-none flex-grow font-bold text-xs sm:text-[15.04px] text-theme"
                    onChange={handleKeywordChange}
                    value={keyword}
                    aria-label="Search keyword"
                  />
                </div>
              </div>
              <div className="flex items-center justify-around sm:justify-between">
                <div className="flex gap-[7px] pl-1 pr-5">
                  <button
                    className="w-[38px] h-[38px]"
                    aria-label="Voice search"
                  >
                    <img
                      src="/images/miceicon.svg"
                      className="w-full h-full"
                      alt="mic"
                    />
                  </button>
                  <button
                    className="w-[38px] h-[38px]"
                    aria-label="Image search"
                  >
                    <img
                      src="/images/frameicon.svg"
                      className="w-full h-full"
                      alt="frame"
                    />
                  </button>
                </div>
                <button
                  type="button"
                  className="pl-0 lg:pl-[8px]"
                  onClick={handleSearch}
                  aria-label="Search"
                >
                  <div className="rounded-l-[4px] overflow-hidden">
                    <div className="w-[150px] sm:w-[157.21px] h-[60.03px] flex items-center bg-[#ff8267] rounded-r-full ">
                      <span className="flex items-center ml-3.5 sm:ml-4 text-center rounded-r-full  w-full h-full text-sm sm:text-[20.12px] capitalize text-theme overflow-hidden font-medium relative">
                        Search
                        <div className="flex items-center pl-3.5 bg-[#ff957e] w-[55px] h-[70px] absolute right-[3px] top-[0px] rotate-[375deg] text-[20.12px]">
                          <svg
                            width="25"
                            height="24"
                            className="rotate-[340deg] relative bottom-1"
                            viewBox="0 0 25 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M9.45497 0.15979C11.7759 0.15979 14.0018 1.08178 15.6429 2.72293C17.2841 4.36408 18.2061 6.58996 18.2061 8.9109C18.2061 11.0785 17.4117 13.071 16.1058 14.6059L16.4693 14.9694H17.5329L24.2645 21.701L22.245 23.7205L15.5134 16.9888V15.9252L15.1499 15.5617C13.5618 16.9168 11.5426 17.6614 9.45497 17.662C7.13403 17.662 4.90815 16.74 3.267 15.0989C1.62585 13.4577 0.703857 11.2318 0.703857 8.9109C0.703857 6.58996 1.62585 4.36408 3.267 2.72293C4.90815 1.08178 7.13403 0.15979 9.45497 0.15979ZM9.45497 2.85244C6.08916 2.85244 3.39651 5.54509 3.39651 8.9109C3.39651 12.2767 6.08916 14.9694 9.45497 14.9694C12.8208 14.9694 15.5134 12.2767 15.5134 8.9109C15.5134 5.54509 12.8208 2.85244 9.45497 2.85244Z"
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
          </div>
        </div>
      </div>

      <MultiLevelSelectModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        buttonRef={buttonRef}
        selectedModal={selectedModal}
        fstLevel={selectedModal === "location" ? locations : categories}
        setFstLevel={
          selectedModal === "location" ? setLocations : setCategories
        }
        fstLevelName={
          selectedModal === "location"
            ? selectedCountryName
            : selectedCategoryName
        }
        setFstLevelName={
          selectedModal === "location"
            ? setSelectedCountryName
            : setSelectedCategoryName
        }
        selectedFstLevelValue={
          selectedModal === "location" ? selectedCountry : selectedCategory
        }
        setSelectedFstLevelValue={
          selectedModal === "location"
            ? setSelectedCountry
            : setSelectedCategory
        }
        scndLevel={selectedModal === "location" ? states : subCategories}
        setScndLevel={
          selectedModal === "location" ? setStates : setSubCategories
        }
        setSelectedScndLevel={
          selectedModal === "location"
            ? setSelectedState
            : setSelectedSubCategory
        }
        setSelectedScndLevelName={
          selectedModal === "location"
            ? setSelectedStateName
            : setSelectedSubCategoryName
        }
        selectedScndLevelName={
          selectedModal === "location"
            ? selectedStateName
            : selectedSubCategoryName
        }
        thrdLevel={selectedModal === "location" ? cities : subSubCategories}
        setThrdLevel={
          selectedModal === "location" ? setCities : setSubSubCategories
        }
        setSelectedThrdLevel={
          selectedModal === "location"
            ? setSelectedCity
            : setSelectedSubSubCategory
        }
        setSelectedThrdLevelName={
          selectedModal === "location"
            ? setSelectedCityName
            : setSelectedSubSubCategoryName
        }
        selectedThrdLevelName={
          selectedModal === "location"
            ? selectedCityName
            : selectedSubSubCategoryName
        }
        handleLocation={handleLocation}
        handleCategory={handleCategory}
      />
    </div>
  );
};

interface MultiLevelSelectModalProps {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  buttonRef: React.RefObject<HTMLButtonElement>;
  selectedModal: string;
  fstLevel: any[];
  setFstLevel: any;
  fstLevelName: string;
  setFstLevelName: any;
  selectedFstLevelValue: number | null;
  setSelectedFstLevelValue: React.Dispatch<React.SetStateAction<number | null>>;
  scndLevel: any[];
  setScndLevel: any;
  setSelectedScndLevel: React.Dispatch<React.SetStateAction<number | null>>;
  setSelectedScndLevelName: any;
  selectedScndLevelName: any;
  thrdLevel: any[];
  setThrdLevel: any;
  setSelectedThrdLevel: React.Dispatch<React.SetStateAction<number | null>>;
  setSelectedThrdLevelName: any;
  selectedThrdLevelName: any;
  handleLocation?: (value: number | null) => void;
  handleCategory?: (value: number | null) => void;
}

export const MultiLevelSelectModal: React.FC<MultiLevelSelectModalProps> = ({
  isModalOpen,
  setIsModalOpen,
  buttonRef,
  selectedModal,
  fstLevel,
  setFstLevel,
  fstLevelName,
  setFstLevelName,
  selectedFstLevelValue,
  setSelectedFstLevelValue,
  scndLevel,
  setScndLevel,
  setSelectedScndLevel,
  setSelectedScndLevelName,
  selectedScndLevelName,
  thrdLevel,
  setThrdLevel,
  setSelectedThrdLevel,
  setSelectedThrdLevelName,
  selectedThrdLevelName,
  handleLocation,
  handleCategory,
}) => {
  const [selectedScndLevelValue, setSelectedScndLevelValue] = useState<
    number | null
  >(null);
  const [selectedThrdLevelValue, setSelectedThrdLevelValue] = useState<
    number | null
  >(null);

  console.log("city-list", thrdLevel);

  const handleSubmit = useCallback(() => {
    if (selectedModal === "location" && handleLocation) {
      handleLocation(
        selectedThrdLevelValue ||
          selectedScndLevelValue ||
          selectedFstLevelValue
      );
    } else if (selectedModal === "category" && handleCategory) {
      handleCategory(
        selectedThrdLevelValue ||
          selectedScndLevelValue ||
          selectedFstLevelValue
      );
    }
    setIsModalOpen(false);
  }, [
    selectedModal,
    handleLocation,
    handleCategory,
    selectedThrdLevelValue,
    selectedScndLevelValue,
    selectedFstLevelValue,
    setIsModalOpen,
  ]);

  const memoizedFstLevel = useMemo(() => {
    if (!Array.isArray(fstLevel)) return [];

    return fstLevel?.length > 0
      ? fstLevel
          .filter((item: any) => item?.id && item?.name)
          .map((item: any) => ({
            value: item?.id,
            label: item?.name,
          }))
      : [];
  }, [fstLevel]);

  const memoizedScndLevel = useMemo(() => {
    if (!Array.isArray(scndLevel)) return [];

    return scndLevel?.length > 0
      ? scndLevel
          .filter((item: any) => item?.id && item?.name)
          .map((item: any) => ({
            value: item?.id,
            label: item?.name,
          }))
      : [];
  }, [scndLevel]);

  const memoizedThrdLevel = useMemo(() => {
    if (!Array.isArray(thrdLevel)) return [];

    return thrdLevel?.length > 0
      ? thrdLevel
          .filter((item: any) => item?.id && item?.name)
          .map((item: any) => ({
            value: item?.id,
            label: item?.name,
          }))
      : [];
  }, [thrdLevel]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <Dialog
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          className="relative z-50"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
          />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.5,
              x: buttonRef.current?.getBoundingClientRect().x,
              y: buttonRef.current?.getBoundingClientRect().y,
            }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.5,
              x: buttonRef.current?.getBoundingClientRect().x,
              y: buttonRef.current?.getBoundingClientRect().y,
            }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 flex items-center justify-center p-4"
          >
            <DialogPanel className="w-full max-w-md bg-white rounded-xl shadow-xl sm:max-w-lg">
              <div className="p-6 space-y-6">
                <div className="w-full flex justify-between items-center">
                  <h2 className="text-lg font-bold text-theme sm:text-2xl">
                    {selectedModal === "location"
                      ? "Select Location"
                      : "Select Category"}
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="self-start text-lg font-bold text-theme cursor-pointer"
                    aria-label="Close modal"
                  >
                    X
                  </button>
                </div>
                <div className="space-y-4">
                  <CustomSelect
                    options={memoizedFstLevel}
                    placeholder={
                      fstLevelName ||
                      (selectedModal === "location"
                        ? "Select Country"
                        : "Select Category")
                    }
                    value={selectedFstLevelValue}
                    onChange={(option: any) => {
                      setSelectedFstLevelValue(option?.value);
                      setFstLevelName(option?.label);
                      setSelectedScndLevelValue(null);
                      setSelectedScndLevelName(null);
                      setSelectedThrdLevelValue(null);
                      setSelectedThrdLevelName(null);
                      setThrdLevel(null);
                    }}
                    textClass="font-medium text-sm sm:text-base text-gray-700"
                  />

                  {scndLevel?.length > 0 && (
                    <CustomSelect
                      options={memoizedScndLevel}
                      placeholder={
                        // selectedScndLevelName ||
                        selectedModal === "location"
                          ? "Select State"
                          : "Select Sub Category"
                      }
                      value={selectedScndLevelValue}
                      onChange={(option: any) => {
                        setSelectedScndLevel(option?.value);
                        setSelectedScndLevelValue(option?.value);
                        setSelectedScndLevelName(option?.label);
                        setSelectedThrdLevelValue(null);
                        setSelectedThrdLevelName(null);
                      }}
                      textClass="font-medium text-sm sm:text-base text-gray-700"
                    />
                  )}
                  {thrdLevel?.length > 0 && (
                    <CustomSelect
                      options={memoizedThrdLevel}
                      placeholder={
                        // selectedThrdLevelName ||
                        selectedModal === "location"
                          ? "Select City"
                          : "Select Sub Sub Category"
                      }
                      value={selectedThrdLevelValue}
                      onChange={(option: any) => {
                        setSelectedThrdLevel(Number(option?.value));
                        setSelectedThrdLevelValue(Number(option?.value));
                        setSelectedThrdLevelName(option?.label);
                      }}
                      textClass="font-medium text-sm sm:text-base text-gray-700"
                    />
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center p-4 border-t border-gray-200">
                <div className="text-theme-orange font-medium w-[calc(100%-100px)] text-ellipsis overflow-hidden text-nowrap">
                  {[
                    fstLevelName ? fstLevelName : "",
                    selectedScndLevelName ? " > " + selectedScndLevelName : "",
                    selectedThrdLevelName ? " > " + selectedThrdLevelName : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                </div>

                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 text-sm font-medium text-white bg-theme-orange rounded-lg shadow-lg hover:shadow-xl transform transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                >
                  Submit
                </button>
              </div>
            </DialogPanel>
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};

export default FilterSearching;
