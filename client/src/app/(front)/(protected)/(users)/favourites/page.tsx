"use client";

import React, { useEffect, useState } from "react";
import GreyButton from "@/components/common/GreyButton";
import { Dialog } from "@headlessui/react";
import AxiosHelper from "@/helper/AxiosHelper";
import dynamic from "next/dynamic";
import CustomSelect from "@/components/inputFields/CustomSelect";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";

const page = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [type, setType] = useState(1)
  const user = useSelector((state: RootState) => state.user.user)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [pageNo, setPageNo] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [favourite, setFavourite] = useState<any[]>([])
  const [limit] = useState(10)

  
  const {
    data: favoritesData,
    loading: favoritesLoading,
    error: favoritesError,
  } = useFetchApiData<any>({
    url: `${type == 1 ? 'getFavoritesAds' : 'getFavoritesBusiness'}`,
    params: {
      limit,
      pageNo,
      orderBy: "createdAt",
      orderDirection: sortBy === "recent" ? "-1" : "1",
      query: searchTerm,
    },
  })

  useEffect(() => {
    // Reset data when type changes
    setFavourite([])
    setPageNo(1)
    setHasMore(true)
  }, [type])

  useEffect(() => {
    if (favoritesData?.record && !favoritesLoading) {
      setFavourite((prevAds) => {
        const newAds = favoritesData.record.filter(
          (newAd: any) => !prevAds.some((prevAd) => prevAd.id === newAd.id)
        );
        return [...prevAds, ...newAds];
      });
      setHasMore(favoritesData.record.length === limit) // If fewer than 10 items are fetched, no more data
    }
  }, [favoritesData, favoritesLoading])

  const handleLoadMore = () => {
    if (hasMore && !favoritesLoading) {
      setPageNo((prevPage) => prevPage + 1) // Increment the page number
    }
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    setPageNo(1) // Reset page number when searching
    setFavourite([]) // Clear existing favourite when searching
  }

  const handleSort = (option: any) => {
    setSortBy(option?.value)
    setPageNo(1) // Reset page number when sorting
    setFavourite([]) // Clear existing favourite when sorting
  }

  const handleTypeChange = (newType: number) => {
    setType(newType)
  }


  return (
    <div className="w-full mt-14 gap-4">
      <div className="w-full flex justify-center items-center gap-6">
        <button type="button"   onClick={() => handleTypeChange(1)}  className={`${type == 1 ? 'bg-theme  text-white': 'text-theme'} px-7 py-2 border border-theme text-[18px] font-medium rounded-[10px]`}>Favourite Ads</button>
        <button type="button"   onClick={() => handleTypeChange(2)}  className={`${type == 2 ? 'bg-theme  text-white': 'text-theme'} px-7 py-2 border border-theme text-[18px] font-medium rounded-[10px]`}>Favourite Business</button>
      </div>
      <div className="grid grid-cols-12 mt-8 gap-4">
        <div className="col-span-12 border rounded-[14px] shadow-allside overflow-hidden">
          <div className="bg-white">
            <div className="flex flex-col cmd:flex-row justify-between cmd:items-center border-b py-4 px-6">
              <h1 className="text-lg font-medium text-[#3A4E5F]">Favourite Ads </h1>
              <div className="mt-6 cmd:mt-0 flex flex-col cmd:flex-row space-y-4 cmd:space-y-0 cmd:space-x-4">
                <div className="relative w-full cmd:w-auto">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={handleSearch}
                    className="pl-5 pr-9 py-2.5 w-full max-w-full cmd:max-w-[200px] xl:max-w-[238px] bg-transparent border border-[#C6C6C680] rounded-lg text-sm focus:outline-none"
                  />
                  <span className="absolute right-2 cmd:right-4 top-3 text-gray-500">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M16.8984 16.4167L11.8906 11.4089M1.875 7.23576C1.875 8.003 2.02612 8.76273 2.31973 9.47157C2.61334 10.1804 3.04369 10.8245 3.58621 11.367C4.12873 11.9095 4.7728 12.3399 5.48164 12.6335C6.19048 12.9271 6.95021 13.0782 7.71745 13.0782C8.48469 13.0782 9.24442 12.9271 9.95326 12.6335C10.6621 12.3399 11.3062 11.9095 11.8487 11.367C12.3912 10.8245 12.8216 10.1804 13.1152 9.47157C13.4088 8.76273 13.5599 8.003 13.5599 7.23576C13.5599 6.46852 13.4088 5.70879 13.1152 4.99995C12.8216 4.29111 12.3912 3.64705 11.8487 3.10452C11.3062 2.562 10.6621 2.13165 9.95326 1.83804C9.24442 1.54443 8.48469 1.39331 7.71745 1.39331C6.95021 1.39331 6.19048 1.54443 5.48164 1.83804C4.7728 2.13165 4.12873 2.562 3.58621 3.10452C3.04369 3.64705 2.61334 4.29111 2.31973 4.99995C2.02612 5.70879 1.875 6.46852 1.875 7.23576Z"
                        stroke="#3A4E5F"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="relative w-full cmd:w-[125px]">
                  <div className="absolute z-20 left-[22px] cmd:left-2.5 top-[50%] translate-y-[-50%]">
                    <svg
                      width="20"
                      height="14"
                      viewBox="0 0 16 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.3035 2.48533H0.923047C0.725896 2.48533 0.536819 2.4054 0.397412 2.26314C0.258006 2.12088 0.179688 1.92793 0.179688 1.72673C0.179688 1.52554 0.258006 1.33259 0.397412 1.19033C0.536819 1.04806 0.725896 0.96814 0.923047 0.96814H14.3035C14.5007 0.96814 14.6897 1.04806 14.8292 1.19033C14.9686 1.33259 15.0469 1.52554 15.0469 1.72673C15.0469 1.92793 14.9686 2.12088 14.8292 2.26314C14.6897 2.4054 14.5007 2.48533 14.3035 2.48533ZM11.8257 6.02543H3.40091C3.20376 6.02543 3.01468 5.94551 2.87528 5.80324C2.73587 5.66098 2.65755 5.46803 2.65755 5.26684C2.65755 5.06565 2.73587 4.87269 2.87528 4.73043C3.01468 4.58817 3.20376 4.50824 3.40091 4.50824H11.8257C12.0228 4.50824 12.2119 4.58817 12.3513 4.73043C12.4907 4.87269 12.569 5.06565 12.569 5.26684C12.569 5.46803 12.4907 5.66098 12.3513 5.80324C12.2119 5.94551 12.0228 6.02543 11.8257 6.02543ZM8.85221 9.56554H6.37435C6.1772 9.56554 5.98812 9.48561 5.84871 9.34335C5.70931 9.20109 5.63099 9.00813 5.63099 8.80694C5.63099 8.60575 5.70931 8.4128 5.84871 8.27054C5.98812 8.12827 6.1772 8.04835 6.37435 8.04835H8.85221C9.04937 8.04835 9.23844 8.12827 9.37785 8.27054C9.51725 8.4128 9.59557 8.60575 9.59557 8.80694C9.59557 9.00813 9.51725 9.20109 9.37785 9.34335C9.23844 9.48561 9.04937 9.56554 8.85221 9.56554Z"
                        fill="#B0B0B0"
                      />
                    </svg>
                  </div>

                  <CustomSelect
                    options={[
                      { label: "Recent", value: "recent" },
                      { label: "Oldest", value: "oldest" },
                    ]}
                    onChange={(option: any) => handleSort(option)}
                    value={sortBy}
                    arrowColor={"#8A8383"}
                    arrowRight={"right-3 cmd:right-2"}
                    arrowSizeWidth={"10"}
                    arrowSizeHeight={"14"}
                    rounded={"9px"}
                    parentClass="pl-[55px] cmd:pl-[36px] py-2 text-[15px] text-theme font-medium border w-full"
                    placeholder="Sort By"
                  />
                </div>
                <div className="flex justify-start cmd:justify-center items-center gap-3 cmd:gap-2.5 px-[22px] cmd:px-4 py-2 text-[15px] text-theme font-medium border rounded-[9px] w-full cmd:w-auto">
                  <div>
                    <svg
                      width="20"
                      height="14"
                      viewBox="0 0 16 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.3035 2.48533H0.923047C0.725896 2.48533 0.536819 2.4054 0.397412 2.26314C0.258006 2.12088 0.179688 1.92793 0.179688 1.72673C0.179688 1.52554 0.258006 1.33259 0.397412 1.19033C0.536819 1.04806 0.725896 0.96814 0.923047 0.96814H14.3035C14.5007 0.96814 14.6897 1.04806 14.8292 1.19033C14.9686 1.33259 15.0469 1.52554 15.0469 1.72673C15.0469 1.92793 14.9686 2.12088 14.8292 2.26314C14.6897 2.4054 14.5007 2.48533 14.3035 2.48533ZM11.8257 6.02543H3.40091C3.20376 6.02543 3.01468 5.94551 2.87528 5.80324C2.73587 5.66098 2.65755 5.46803 2.65755 5.26684C2.65755 5.06565 2.73587 4.87269 2.87528 4.73043C3.01468 4.58817 3.20376 4.50824 3.40091 4.50824H11.8257C12.0228 4.50824 12.2119 4.58817 12.3513 4.73043C12.4907 4.87269 12.569 5.06565 12.569 5.26684C12.569 5.46803 12.4907 5.66098 12.3513 5.80324C12.2119 5.94551 12.0228 6.02543 11.8257 6.02543ZM8.85221 9.56554H6.37435C6.1772 9.56554 5.98812 9.48561 5.84871 9.34335C5.70931 9.20109 5.63099 9.00813 5.63099 8.80694C5.63099 8.60575 5.70931 8.4128 5.84871 8.27054C5.98812 8.12827 6.1772 8.04835 6.37435 8.04835H8.85221C9.04937 8.04835 9.23844 8.12827 9.37785 8.27054C9.51725 8.4128 9.59557 8.60575 9.59557 8.80694C9.59557 9.00813 9.51725 9.20109 9.37785 9.34335C9.23844 9.48561 9.04937 9.56554 8.85221 9.56554Z"
                        fill="#B0B0B0"
                      />
                    </svg>
                  </div>
                  <span>Filter</span>
                </div>
                <div className="w-full cmd:max-w-[180px] text-sm px-6 py-1.5 bg-theme-orange text-white rounded-[9px] tracking-wider flex gap-x-1.5 justify-center items-center">
                  <span className="text-lg">+</span> Post New Ad
                </div>
              </div>

            </div>

            <div className="relative overflow-x-auto">
              <table className="w-[1100px] overflow-auto 2xl:w-full text-sm  text-left text-gray-500 ">
                <thead className="text-xs text-[#56505A] uppercase border-b text-center">
                  <tr>
                    <th scope="col" className="p-4">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                      />
                    </th>
                    <th scope="col" className="font-semibold px-6 py-3">
                      Ad Details
                    </th>
                    <th scope="col" className="font-semibold px-6 py-3">
                      Publish
                    </th>
                    <th scope="col" className="font-semibold px-6 py-3">
                      Expire
                    </th>
                    <th scope="col" className="font-semibold px-6 py-3">
                      Status
                    </th>
                    <th scope="col" className="font-semibold px-6 py-3">
                      Chat
                    </th>
                    <th scope="col" className="font-semibold px-6 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {favoritesLoading ?
                    <>
                      <tr className="border-b w-full bg-gray-300 animate-pulse h-[40vh]">
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </> : (
                      <>
                        {favoritesError ? <div className="text-red-500 w-full text-center p-10">
                          {favoritesError}
                        </div> :

                          favourite?.map((ad: any, index: number) => (
                            <tr key={index} className="border-b hover:bg-gray-50 h-full">
                              <td className="p-4">
                                <input
                                  type="checkbox"
                                  className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                                />
                              </td>
                              <td className="px-1 py-4 max-w-[400px] 3xl:max-w-[510px] overflow-hidden">
                                <div className="w-full flex items-center gap-2.5">
                                  <img
                                    src={ad?.image?.[0] || ad?.gallery?.[0]}
                                    alt={ad?.title || ad?.business_name }
                                    className="w-20 h-16 rounded-lg object-cover"
                                  />
                                  <div className="w-full flex flex-col gap-y-2">
                                    <div className="w-full flex items-center">
                                      <h3 className="inline-block max-w-[calc(100%-160px)] font-semibold text-theme text-[17px] whitespace-nowrap overflow-hidden text-ellipsis">
                                        {ad?.title || ad?.business_name}
                                      </h3>
                                      {ad.is_feature && (
                                        <div className="ml-2.5 flex justify-center items-center rounded px-2 py-[4px] text-[9px] leading-tight tracking-widest font-figtree font-medium bg-[#5E5BFA] text-white min-w-[50px]">
                                          Featured
                                        </div>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-y-4 gap-x-[60px] mt-1 text-sm text-gray-500">
                                      <div className="flex items-center gap-x-2">
                                        <div className="min-w-[21px] min-h-[21px] flex justify-center items-center rounded bg-[#F2F4F8]">
                                          <svg
                                            width="14"
                                            height="15"
                                            viewBox="0 0 14 15"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                          >
                                            <path
                                              d="M10.9802 5.94167C12.1947 5.94167 13.1792 4.95715 13.1792 3.74269C13.1792 2.52822 12.1947 1.5437 10.9802 1.5437C9.76577 1.5437 8.78125 2.52822 8.78125 3.74269C8.78125 4.95715 9.76577 5.94167 10.9802 5.94167Z"
                                              stroke="#3A4E5F"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                            <path
                                              d="M3.6443 13.2715C4.85876 13.2715 5.84328 12.287 5.84328 11.0725C5.84328 9.85805 4.85876 8.87354 3.6443 8.87354C2.42983 8.87354 1.44531 9.85805 1.44531 11.0725C1.44531 12.287 2.42983 13.2715 3.6443 13.2715Z"
                                              stroke="#3A4E5F"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                            <path
                                              d="M8.77527 8.87365H13.1732V12.5386C13.1732 12.733 13.096 12.9195 12.9585 13.0569C12.8211 13.1944 12.6346 13.2716 12.4402 13.2716H9.50826C9.31386 13.2716 9.12742 13.1944 8.98995 13.0569C8.85249 12.9195 8.77527 12.733 8.77527 12.5386V8.87365ZM1.44531 1.5437H5.84328V5.20868C5.84328 5.40308 5.76606 5.58952 5.62859 5.72698C5.49113 5.86445 5.30469 5.94167 5.11029 5.94167H2.17831C1.98391 5.94167 1.79747 5.86445 1.66 5.72698C1.52254 5.58952 1.44531 5.40308 1.44531 5.20868V1.5437Z"
                                              stroke="#3A4E5F"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                        </div>
                                        <div className="font-medium text-[11px] text-theme border border-[#F2F4F8] rounded flex justify-center items-center px-2.5">
                                          {ad.categoryDetails?.name || "N/A"}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <div className="min-w-[21px] min-h-[21px] flex justify-center items-center rounded bg-[#F2F4F8]">
                                          <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="#3A4E5F"
                                            viewBox="0 0 24 24"
                                          >
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth="2"
                                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth="2"
                                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                            />
                                          </svg>
                                        </div>
                                        <div className="font-medium text-[12px] text-theme">
                                          {ad.views || 0}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-1 py-4">
                                <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                                  <div>{new Date(ad.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
                                  <div>{new Date(ad.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()}</div>
                                </div>
                              </td>
                              <td className="px-1 py-4">
                                <div className="text-xs font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                                  <div className="text-center">{new Date(ad.expireAt).toLocaleDateString()}</div>
                                  <div className="text-center">{new Date(ad.expireAt).toLocaleTimeString()}</div>
                                </div>
                              </td>
                              <td className="px-1 py-4">
                                <div className="flex justify-center items-center">
                                  <span
                                    className={`px-3 py-1 text-xs font-medium rounded-sm ${ad.status === 1
                                      ? "bg-[#DAE2F4] text-[#1A366E]"
                                      : ad.status === 2
                                        ? "bg-[#FFD5CD] text-[#F06C50]"
                                        : "bg-[#DCF4DA] text-[#0A6D01]"
                                      }`}
                                  >
                                    {ad.status == 1 ? 'Live' : ad.status == 2 ? 'Pending' : 'Expired'}
                                  </span>
                                </div>
                              </td>
                              <td className="px-1 py-4">
                                <div className="flex flex-col justify-center items-center">
                                  <svg width="21" height="21" className="cursor-pointer" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.69141 12.4803H12.6914V10.4803H4.69141V12.4803ZM4.69141 9.48035H16.6914V7.48035H4.69141V9.48035ZM4.69141 6.48035H16.6914V4.48035H4.69141V6.48035ZM0.691406 20.4803V2.48035C0.691406 1.93035 0.887406 1.45968 1.27941 1.06835C1.67141 0.677013 2.14207 0.481013 2.69141 0.480347H18.6914C19.2414 0.480347 19.7124 0.676347 20.1044 1.06835C20.4964 1.46035 20.6921 1.93101 20.6914 2.48035V14.4803C20.6914 15.0303 20.4957 15.5013 20.1044 15.8933C19.7131 16.2853 19.2421 16.481 18.6914 16.4803H4.69141L0.691406 20.4803ZM3.84141 14.4803H18.6914V2.48035H2.69141V15.6053L3.84141 14.4803Z" fill="#3A4E5F" />
                                  </svg>
                                </div>
                              </td>
                              <td className="px-1 py-4">
                                <div className="flex justify-center items-center">
                                  <button className="text-gray-500 hover:text-gray-700">
                                    <svg
                                      className="w-5 h-5"
                                      fill="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                    </svg>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </>
                    )}
                </tbody>
              </table>
            </div>

            {hasMore && (
              <div className="flex items-center justify-end my-4 px-4">
                <GreyButton
                  text={favoritesLoading ? "Loading..." : "Load More"}
                  paddingLeft={"pl-4"}
                  class_name="mt-0 w-full max-w-[217px]"
                  onClick={handleLoadMore}
                  disabled={favoritesLoading}
                />
              </div>
            )}
          </div>
        </div>
        <Dialog
          open={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          className="relative z-10 focus:outline-none"
        >
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black bg-opacity-50">
            <div className="bg-white rounded-lg p-8 max-w-6xl w-full max-h-[95vh] overflow-y-auto relative">

            </div>
          </div>
        </Dialog>
      </div>
    </div>
  );
};

export default page;
