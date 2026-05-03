"use client";

import React, { useEffect, useState } from "react";
import GreyButton from "@/components/common/GreyButton";

const page = () => {
  return (
    <div className="flex flex-col w-full items-center">
      <div className="flex flex-col md:flex-row w-full h-[500px] gap-6 ">
        <div className="flex mt-8 w-full md:w-[50%] h-full">
          <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-4">
            <div className="rounded-lg cols-2 w-full h-full bg-white shadow-allside"></div>
            <div className="rounded-lg cols-2 w-full h-full bg-white shadow-allside"></div>
            <div className="rounded-lg cols-2 w-full h-full bg-white shadow-allside"></div>
            <div className="rounded-lg cols-2 w-full h-full bg-white shadow-allside"></div>
          </div>
        </div>
        <div className="rounded-lg flex w-full md:w-[50%] h-full mt-8  bg-white shadow-allside">

        </div>
      </div>
      <div className="flex w-full h-[500px] gap-6 mt-16">
        <div className="rounded-lg flex w-[20%] h-full bg-white shadow-allside">

        </div>
        <div className="rounded-lg w-[60%] h-full bg-white shadow-allside">

        </div>
        <div className="rounded-lg w-[20%] h-full bg-white shadow-allside">

        </div>
        </div>
    </div>
  );
};

export default page;
