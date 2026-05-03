"use client";

import React, { useEffect, useState } from "react";
import GreyButton from "@/components/common/GreyButton";

const page = () => {
  return (
    <div className="w-full mt-14 gap-4">
      <div className="w-full flex-wrap flex sm:flex-nowrap justify-center items-center gap-2 md:gap-6">
        <button type="button" className="min-w-full cxs:min-w-[200px] px-7 md:px-4 py-2 border border-theme text-theme hover:bg-theme  hover:text-white text-[18px] font-medium rounded-[10px]">Orders</button>
        <button type="button" className="min-w-full cxs:min-w-[200px] px-7 md:px-4 py-2 border border-theme text-theme hover:bg-theme  hover:text-white text-[18px] font-medium rounded-[10px]">Payments</button>
        <button type="button" className="min-w-full cxs:min-w-[200px] px-7 md:px-4 py-2 border border-theme text-theme hover:bg-theme  hover:text-white text-[18px] font-medium rounded-[10px]">Invoices</button>
      </div>
      <div className="grid grid-cols-12 mt-8 gap-4">
        <div className="bg-[#f2f4f8] col-span-12 border rounded-[14px] shadow-allside overflow-hidden">
          <div className="bg-[#f2f4f8]">
            <div className="flex flex-col cmd:flex-row justify-between cmd:items-center border-b py-4 px-6">
              <h1 className="text-[22px] font-medium text-[#3A4E5F]">Orders</h1>
              <div className="mt-6 cmd:mt-0 flex flex-col cmd:flex-row space-y-4 cmd:space-y-0 cmd:space-x-4">
                <div className="relative w-full cmd:w-auto">
                  <input
                    type="text"
                    placeholder="Search"
                    className="pl-5 pr-9 py-2 w-full max-w-full cmd:max-w-[200px] xl:max-w-[238px] bg-transparent border border-[#C6C6C680] rounded-lg text-sm focus:outline-none"
                  />
                  <span className="absolute right-2 cmd:right-4 top-2.5 text-gray-500">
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

                <div className="flex justify-start cmd:justify-center items-center gap-3 cmd:gap-2.5 px-[22px] cmd:px-4 py-1 text-[15px] text-theme font-medium border rounded-[6px] w-full cmd:w-auto">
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
                <div className="text-sm h-[36px] leading-[1] px-3 py-1 border border-theme-orange text-theme-orange rounded-[6px] tracking-wider flex gap-x-1.5 justify-center items-center">
                  View All
                </div>
                <div className="flex items-center gap-2.5">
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
              </div>

            </div>

            <div className="relative">
              <div className="relative overflow-x-auto">
                <table className="w-[1024px] lg:w-[1100px] xl:w-full overflow-auto 2xl:w-full text-sm  text-left text-gray-500 ">
                  <thead className="text-xs text-[#56505A] uppercase border-b text-center">
                    <tr className="text-[16px]">
                      <th scope="col" className="p-4">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                        />
                      </th>
                      <th scope="col" className="font-semibold px-6 py-3">
                        Order
                      </th>
                      <th scope="col" className="font-semibold px-6 py-3">
                        Transaction Id
                      </th>
                      <th scope="col" className="font-semibold px-6 py-3">
                        Date
                      </th>
                      <th scope="col" className="font-semibold px-6 py-3">
                        Price
                      </th>
                      <th scope="col" className="font-semibold px-6 py-3">
                        Status
                      </th>
                      <th scope="col" className="font-semibold px-6 py-3">

                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        id: 1,
                        order: "1 Top Ad For 30 Days",
                        views: "525",
                        transactionId: "#1555555",
                        date: "16 July, 2024",
                        time: "18:30 PM",
                        status: "Completed",
                        price: "₹499",
                      },
                      {
                        id: 2,
                        order: "1 Top Ad For 30 Days",
                        views: "525",
                        transactionId: "#1555555",
                        date: "16 July, 2024",
                        time: "18:30 PM",
                        status: "Pending",
                        price: "₹499",
                      },
                      {
                        id: 3,
                        order: "1 Top Ad For 30 Days",
                        views: "525",
                        transactionId: "#1555555",
                        date: "16 July, 2024",
                        time: "18:30 PM",
                        status: "Completed",
                        price: "₹499",
                      },
                    ].map((ad) => (
                      <tr key={ad.id} className="border-b hover:bg-gray-50 h-full">
                        <td className="p-4">
                          <input
                            type="checkbox"
                            className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                          />
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-[15px] font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div className="bg-white py-1 px-2 rounded">{ad.order}</div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-[15px] font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div>{ad.transactionId}</div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-[15px] font-medium text-theme tracking-wide flex gap-y-2 justify-center items-center">
                            <div className="text-center">{ad.date}</div> <span className="px-1.5 text-theme-orange">|</span>
                            <div className="text-center">{ad.time}</div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="text-[15px] font-medium text-theme tracking-wide flex flex-col gap-y-2 justify-center items-center">
                            <div className="text-center">{ad.price}</div>
                          </div>
                        </td>
                        <td className="px-1 py-4">
                          <div className="flex justify-center items-center">
                            <span
                              className={`px-3 py-1 text-[15px] font-medium rounded-sm ${ad.status === "Completed"
                                ? "bg-[#DAE2F4] text-[#1A366E]"
                                : ad.status === "Pending"
                                  ? "bg-[#FFD5CD] text-[#F06C50]"
                                  : "bg-[#DCF4DA] text-[#0A6D01]"
                                }`}
                            >
                              {ad.status}
                            </span>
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
                  </tbody>
                </table>
              </div>
              <div
                className="w-full vxs:w-[95%] mx-auto rounded-sm bg-white flex items-center flex-col sm:flex-row justify-between mt-[25px] mb-3.5 py-2 px-4"
                aria-label="Table navigation"
              >
                <span className=" text-sm font-normal text-gray-400 dark:text-gray-400 mb-4 md:mb-0 block w-full md:inline md:w-auto">
                  Showing{" "}
                  <span className="dark:text-white">
                    1 to 5
                  </span>{" "}
                  of{" "}
                  <span className="dark:text-white">
                    of 25 entries
                  </span>
                </span>
                <div>
                  <ul className="inline-flex -space-x-px rtl:space-x-reverse text-sm h-8">
                    <li>
                      <a
                        href="#"
                        className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] rounded-s-lg hover:bg-[#5b8dee]"
                      >
                        Previous
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] hover:bg-[#5b8dee]"
                      >
                        1
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] hover:bg-[#5b8dee]"
                      >
                        2
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        aria-current="page"
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] hover:bg-[#5b8dee]"
                      >
                        3
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] hover:bg-[#5b8dee]"
                      >
                        4
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] hover:bg-[#5b8dee]"
                      >
                        5
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 hover:text-white bg-[#eeeff1] rounded-e-lg hover:bg-[#5b8dee]"
                      >
                        Next
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
