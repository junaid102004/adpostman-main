"use client";

import React from "react";
import CommonBanner from "@/components/home/CommonBanner";
import RootLayout from "./(front)/layout";
import SubHeading from "@/components/home/SubHeading";
import LaArrowRight from "@/icons/LaArrowRight";
import SearchBox from "@/components/common/SearchBox";
import { pageAPI } from "@/constant/common";

const page = () => {
  const data = Array(6).fill({
    imgSrc: "/images/fileDir.png",
    questionTitle: "Have any Question?",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  });
  return (
    <RootLayout>
      <div>
      <CommonBanner pageAPI={pageAPI?.notfound1} />

        <div className="custom-container mx-auto">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap ">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[60px] font-figtree font-extrabold  text-theme mb-8">
              Looks likes, <span className="text-theme-orange">the page</span>{" "}
              you <br />
              were looking for, is{" "}
              <span className="text-theme-orange">missing...</span>
            </h3>
            <img
              src="/images/notFound.png"
              alt="not-found"
              className="max-w-[650px] w-full md:mb-12"
            />
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[60px] font-figtree font-extrabold  text-theme mb-8">
              Let us help you <span className="text-theme-orange">find</span>{" "}
              what you
              <br />
              were <span className="text-theme-orange">looking</span> for
            </h3>
          </div>

          {/* Search Button Start */}
          <SearchBox placeholder="Type here..." />
          {/* Search Button End */}

          <div className="section-gap">
            <h3 className="text-center px-1 text-3xl sm:text-5xl lg:text-[60px] font-figtree font-extrabold  text-theme mb-8">
              Want to <span className="text-theme-orange">Explore</span> More?
            </h3>
            <div className="font-lexend w-full grid grid-cols-1 cxs:grid-cols-2 radius-[9px] hover:border-[#FF8267] cursor-pointer lg:grid-cols-3 grid-rows-2 gap-8 px-4 mt-20 mb-16">           
               {data.map((item, index) => (
                <div
                  key={index}
                  className="rounded-[10px] flex gap-6 shadow-allside p-8"
                >
                  <div>
                    <img
                      src={item.imgSrc}
                      alt=""
                      className="min-w-[60px] w-full"
                    />
                  </div>
                  <div>
                    <div className="mb-2 flex justify-between items-center text-[16px] text-theme font-bold">
                      <h4>{item.questionTitle}</h4>
                      <span>
                        <LaArrowRight />
                      </span>
                    </div>
                    <p className="text-[11px] text-sub-theme">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RootLayout>
  );
};

export default page;
