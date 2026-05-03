"use client";

import React, { useEffect, useState } from "react";
import GreyButton from "@/components/common/GreyButton";
import useFetchApiData from "../../../../../hooks/useFetchApiData";

const Page = () => {
  const {
    data: activePlan,
    loading: activePlanLoading,
    error: activePlanError,
  } = useFetchApiData<any>({
    url: `user-activeplan`,
  });

  const {
    data: activeAddOnPlan,
    loading: addOnPlanLoading,
    error: addOnPlanError,
  } = useFetchApiData<any>({
    url: `user-active-addon-plan`,
  });

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const calculateRemainingDays = (expiryDate: string) => {
    if (!expiryDate) return 0;
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateProgressPercentage = (
    purchaseDate: string,
    expiryDate: string
  ) => {
    if (!purchaseDate || !expiryDate) return 0;
    const start = new Date(purchaseDate);
    const end = new Date(expiryDate);
    const today = new Date();

    const totalDuration = end.getTime() - start.getTime();
    const elapsedDuration = today.getTime() - start.getTime();

    return Math.min(
      100,
      Math.max(0, Math.round((elapsedDuration / totalDuration) * 100))
    );
  };

  const remainingDays = calculateRemainingDays(activePlan?.expiry_date);
  const progressPercentage = calculateProgressPercentage(
    activePlan?.purchase_date,
    activePlan?.expiry_date
  );
  return (
    <div className="grid grid-cols-12 mt-12 gap-4 px-2 xs:px-3 md:px-5">
      <div className="col-span-12 mb-12 grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 flex flex-col gap-2">
          <span className="text-[20px] md:text-[24px] font-figtree font-semibold text-[#6a7587]">
            Current Plan
          </span>
          <div className="flex flex-col justify-start items-start">
            <span className="text-[14px] md:text-[16px] font-figtree text-[#526273] font-semibold ">
              Your Current Plan is {activePlan?.planName}
            </span>
            <span className="text-[12px] md:text-[14px] font-figtree text-[#6e7377] font-medium">
              A simple start for everyone
            </span>
          </div>
          <div className="flex flex-col justify-start items-start">
            <span className="text-[14px] md:text-[16px] font-figtree text-[#526273] font-semibold ">
              Active Until {formatDate(activePlan?.expiry_date)}
            </span>
            <span className="text-[12px] md:text-[14px] font-figtree text-[#6e7377] font-medium">
              We will send you a notification upon subscription expiration
            </span>
          </div>
          <div className="flex flex-col justify-start items-start">
            <div className="flex flex-col justify-start items-start">
              <span className="text-[14px] md:text-[16px] font-figtree text-[#526273] font-semibold ">
                ₹{activePlan?.plan_price} per {activePlan?.duration_type}{" "}
                <span className="uppercase bg-[#e5ebfb] text-[#588ee4] font-bold text-xs md:text-sm text-center px-2 py-1 rounded ml-2">
                  Popular
                </span>
              </span>
              <span className="text-[12px] md:text-[14px] font-figtree text-[#6e7377] font-medium mt-1.5">
                Standard Plan for small to medium businesses
              </span>
            </div>
            <div className="flex flex-row gap-3 mt-4">
              <button className="px-3 md:px-4 py-2 text-[10px] md:text-[12px] text-white bg-[#5b8dee] rounded-[3px]">
                Upgrade Plan
              </button>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 flex flex-col gap-3 mt-6 md:mt-0">
          <div
            className="p-3 md:p-4 mb-4 text-xs md:text-sm rounded-lg bg-[#fff2e1] flex items-start justify-start gap-1 flex-col"
            role="alert"
          >
            <span className="text-[#faaf46] font-semibold">
              We need your attention!
            </span>
            <span className="text-[#f0b059]">Your Plan requires update.</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-row justify-between items-center">
              <span className="text-[14px] md:text-[16px] font-figtree font-bold text-[#5a626e]">
                Days
              </span>
              <span className="text-[14px] md:text-[16px] font-figtree font-bold text-[#5a626e]">
                {activePlan?.duration_type === "Month"
                  ? `${30 - remainingDays} of 30 Days`
                  : `${7 - remainingDays} of 7 Days`}
              </span>
            </div>
            <div className="w-full rounded-full">
              <div className="w-full rounded-full bg-gray-100">
                <div
                  className="bg-[#5b8dee] text-xs font-medium text-blue-100 text-center p-1.5 leading-none rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <p className="text-[12px] md:text-[14px] text-[#8a939c] mt-0.5">
                {remainingDays} {remainingDays === 1 ? "day" : "days"} remaining
                until your plan requires update
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <div className="w-full p-4 md:p-6 bg-white border border-gray-200 rounded-lg shadow-md">
            {/* Plan Title */}
            <div className="w-full flex justify-between items-center">
              <div className="inline rounded-sm px-2 py-1 text-xs md:text-sm font-semibold text-[#668ae2] bg-[#e6ecfa] uppercase mb-2">
                Standard
              </div>

              {/* Price */}
              <h2 className="text-[#5e8bea] flex items-end">
                <span className="relative top-2 pr-1 font-semibold self-start">
                  $
                </span>{" "}
                <div className="text-4xl md:text-6xl font-normal ">99</div>
                <span className="text-base md:text-lg text-gray-500">
                  /month
                </span>
              </h2>
            </div>

            {/* Features List */}
            <ul className="mt-4 space-y-2">
              <li className="flex items-center text-[#687a8e] text-sm md:text-base">
                <span className="mr-2 text-[#687a8e]">•</span> 10 Users
              </li>
              <li className="flex items-center text-[#687a8e] text-sm md:text-base">
                <span className="mr-2 text-[#687a8e]">•</span> Up to 10 GB
                storage
              </li>
              <li className="flex items-center text-[#687a8e] text-sm md:text-base">
                <span className="mr-2 text-[#687a8e]">•</span> Basic Support
              </li>
            </ul>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between mb-1 text-xs md:text-sm font-medium text-gray-600">
                <span>Days</span>
                <span>65% Completed</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-[#5b8ded] h-2.5 rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
              <p className="mt-1.5 text-xs md:text-sm text-[#6d767f]">
                4 days remaining
              </p>
            </div>

            {/* Button */}
            <button className="w-full px-4 py-2 mt-6 text-white bg-[#5b8dee] rounded-[4px] hover:bg-blue-500 text-sm md:text-base">
              Upgrade Plan
            </button>
          </div>
        </div>
        <div className="md:col-span-6 mt-4 md:mt-0">
          <div className="w-full p-4 md:p-6 bg-white border border-gray-200 rounded-lg shadow-md">
            {/* Plan Title */}
            <div className="w-full flex justify-between items-center">
              <div className="inline rounded-sm px-2 py-1 text-xs md:text-sm font-semibold text-[#668ae2] bg-[#e6ecfa] uppercase mb-2">
                Standard
              </div>

              {/* Price */}
              <h2 className="text-[#5e8bea] flex items-end">
                <span className="relative top-2 pr-1 font-semibold self-start">
                  $
                </span>{" "}
                <div className="text-4xl md:text-6xl font-normal ">99</div>
                <span className="text-base md:text-lg text-gray-500">
                  /month
                </span>
              </h2>
            </div>

            {/* Features List */}
            <ul className="mt-4 space-y-2">
              <li className="flex items-center text-[#687a8e] text-sm md:text-base">
                <span className="mr-2 text-[#687a8e]">•</span> 10 Users
              </li>
              <li className="flex items-center text-[#687a8e] text-sm md:text-base">
                <span className="mr-2 text-[#687a8e]">•</span> Up to 10 GB
                storage
              </li>
              <li className="flex items-center text-[#687a8e] text-sm md:text-base">
                <span className="mr-2 text-[#687a8e]">•</span> Basic Support
              </li>
            </ul>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between mb-1 text-xs md:text-sm font-medium text-gray-600">
                <span>Days</span>
                <span>65% Completed</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-[#5b8ded] h-2.5 rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
              <p className="mt-1.5 text-xs md:text-sm text-[#6d767f]">
                4 days remaining
              </p>
            </div>

            {/* Button */}
            <button className="w-full px-4 py-2 mt-6 text-white bg-[#5b8dee] rounded-[4px] hover:bg-blue-500 text-sm md:text-base">
              Upgrade Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
