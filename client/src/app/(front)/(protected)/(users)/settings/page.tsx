"use client";

import React, { useEffect, useState } from "react";
import GreyButton from "@/components/common/GreyButton";

const page = () => {
  return (
    <div className="grid grid-cols-12 mt-12 gap-4">
      <div className="col-span-12 flex justify-between gap-2 mb-7">
        <div className="col-span-1 flex justify-start items-center">
          <div className=" flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Account
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Notifications
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Security
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Privacy
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Payments
            </button>
          </div>
        </div>
      </div>
      <div className=" col-span-12 mb-12 w-full flex i gap-7">
        <form className="w-full">
          <div className="flex flex-col justify-start w-full">
            <h4 className="text-[25px] font-bold text-theme mb-5">
              Change Password
            </h4>

            {/* Alert for password requirements */}
            <div
              className="p-3 md:p-4 mb-4 text-xs md:text-sm rounded-lg bg-[#fff2e1] flex items-start justify-start gap-1 flex-col w-full"
              role="alert"
            >
              <span className="text-[#faaf46] font-semibold">
                Ensure that these requirements are met!
              </span>
              <span className="text-[#f0b059] text-[15px]">
                Minimum 8 characters long, includes uppercase & symbol
              </span>
            </div>

            {/* New Password and Confirm Password Fields in the Same Row */}
            <div className="flex space-x-4 mb-6">
              {/* New Password Field */}
              <div className="w-1/2">
                <label
                  htmlFor="new-password"
                  className="   text-sub-theme font-normal text-[16px] "
                >
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  placeholder="Enter new password"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none mt-1  w-full"
                  required
                />
              </div>

              {/* Confirm Password Field */}
              <div className="w-1/2">
                <label
                  htmlFor="confirm-password"
                  className=" text-sub-theme font-normal text-[16px] "
                >
                  Confirm New Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  placeholder="Confirm new password"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none  mt-1 w-full"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-blue-500 text-white font-lexend font-semibold text-[16px] py-3 rounded-md w-[25%] hover:bg-blue-700 transition-colors"
            >
              Change Password
            </button>
          </div>
        </form>
      </div>
      <div className="col-span-12 grid grid-cols-5 gap-2 mb-7">
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center hover:text-white hover:bg-theme rounded-md px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] group-hover:text-white font-medium px-2 py-2">
              Account
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Notifications
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Security
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Privacy
            </button>
          </div>
        </div>
        <div className="col-span-1 flex justify-start items-center">
          <div className="flex group justify-center items-center  hover:text-white hover:bg-theme rounded-md  px-8">
            <svg
              width="20"
              height="19"
              viewBox="0 0 20 19"
              fill="none"
              className="stroke-[#3A4E5F] group-hover:stroke-[#FFF]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.10547 15.9813C1.10547 14.8417 1.5582 13.7487 2.36407 12.9428C3.16994 12.1369 4.26293 11.6842 5.4026 11.6842H13.9969C15.1365 11.6842 16.2295 12.1369 17.0354 12.9428C17.8413 13.7487 18.294 14.8417 18.294 15.9813C18.294 16.5512 18.0676 17.0977 17.6647 17.5006C17.2618 17.9035 16.7153 18.1299 16.1454 18.1299H3.25403C2.6842 18.1299 2.1377 17.9035 1.73477 17.5006C1.33183 17.0977 1.10547 16.5512 1.10547 15.9813Z"
                stroke-width="1.71885"
                stroke-linejoin="round"
              />
              <path
                d="M9.69941 7.3871C11.4793 7.3871 12.9223 5.94418 12.9223 4.16425C12.9223 2.38432 11.4793 0.941406 9.69941 0.941406C7.91948 0.941406 6.47656 2.38432 6.47656 4.16425C6.47656 5.94418 7.91948 7.3871 9.69941 7.3871Z"
                stroke-width="1.71885"
              />
            </svg>

            <button className="text-theme text-[16px] font-medium  group-hover:text-white hover:bg-theme  rounded px-2 py-2">
              Payments
            </button>
          </div>
        </div>
      </div>
      <div className="col-span-12 mb-12 flex-col  items-center gap-7">
        <div className="flex  justify-start shadow-l mb-5">
   <h4 className="text-[20px] text-theme font-lexend font-semibold" >
    Recent Devices
   </h4>
        </div>
        <div className="flex">
  <h5 className="text-start text-sub-theme font-lexend font-normal">
    Change the notifications setiings , the user will get updated
  </h5>
        </div>
        <table className="min-w-full table-auto  mt-5">
  <thead>
    <tr className="bg-white mb-4">
      <th className="px-4 py-2 text-left text-theme text-[20px] font-semibold">Type</th>
      <th className="px-4 py-2 text-left text-[20px] font-semibold text-theme">Email</th>
      <th className="px-4 py-2 text-left text-[20px] font-semibold text-theme">Browser</th>
      <th className="px-4 py-2 text-left text-[20px] font-semibold text-theme">App</th>
    </tr>
  </thead>
  <tbody>
    <tr className=" bg-white">
      <td className="px-4 py-2 text-[16px] text-sub-theme">
         New Account for you
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
    </tr>
    <tr className=" bg-gray-50">
      <td className="px-4 py-2 text-[16px] text-sub-theme">
         Account Activity
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
    </tr>
    <tr className=" bg-white">
      <td className="px-4 py-2 text-[16px] text-sub-theme">
        A new Browser used to sign in
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
    </tr>
    <tr className=" bg-gray-50">
      <td className="px-4 py-2  text-[16px] text-sub-theme">
        A new device is linked 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
      <td className="px-4 py-2 text-sm text-gray-700">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-theme" /> 
      </td>
    </tr>
  
  </tbody>
</table>
<div className="flex flex-row justify-start gap-3">
<button className="flex bg-[#5b8dee] font-normal rounded-md mt-4 py-2 px-4 text-white">
Save changes
</button>  <button className="flex bg-gray-200 font-normal rounded-md mt-4 py-2 px-4 text-sub-theme">
Discard
</button>
</div>


      </div>
    </div>
  );
};

export default page;
