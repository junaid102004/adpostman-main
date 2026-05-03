"use client";

import React, { useEffect, useState } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import PolicyList from "@/components/common/PolicyList";
import AxiosHelper from "@/helper/AxiosHelper";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import { pageAPI } from "@/constant/common";

interface PolicyListProps {
  id?: number;
  title?: string;
  content?: string;
}

/******  6dc6fbf1-7ffb-446a-beba-fda09af7f36d  *******/
const page = () => {
  const [listing, setListingPolicy] = useState<PolicyListProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null); // Error state

  const fetchListingPolicyData = async () => {
    try {
      const response = await AxiosHelper.getData("page-detail/listing-policy");
      const data = response.data.data;
      // Check if data is an array and has content
      if (Array.isArray(data) && data.length > 0) {
        setListingPolicy(data);
        data; // Set the privacy policy data to state
      } else {
        console.error("No valid data found");
        setError("Failed to load Listing Policies. Please try again.");
      }
    } catch (error) {
      console.error("Error fetching Privacy Policy data:"); // Log specific error message
    } finally {
      setLoading(false); // Set loading to false once the data is fetched
    }
  };
  const policyLabels = listing.map((policy, index) => ({
    id: index + 1, // Ensure each item has a unique id
    label: policy.title, // Using the title as the label for each policy
    content: policy.content, // Add content for the policy
  }));
  useEffect(() => {
    fetchListingPolicyData(); // Fetch the privacy policy data on component mount
  }, []);

  if (loading) return <div>Loading...</div>; // Show a loading message while the data is being
  return (
    <div>
      <CommonBanner pageAPI={pageAPI.listingpolicy1} />

      <div className="section-gap custom-container mx-auto">
        <div className="flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="mb-4">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme">
            Listing <span className="text-theme-orange">Policy</span>
          </h3>
          <p className="subHeading-gap-top font-medium text-base sm:text-[20px] text-theme text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>

        <div className="section-gap">
          {loading && <div className="text-center">Loading...</div>}
          {!loading && error && (
            <div className="text-center text-red-500">
              {error}
              {/* <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-theme-orange text-white rounded"
        >
          Retry
        </button> */}
            </div>
          )}
          <PolicyList policyLabels={policyLabels} />
        </div>
        {/* Featured Business */}
        <FeaturedAdsCardSlider color={"#FF8267"} />

        <div className="secton-gap">
          {/* Advertise Your Business */}
          <div className="section-gap sm:px-5">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>

          {/* Featured Ads */}
          <FeaturedBusinessCardSlider />

          {/* Free Course & what our users say */}
          <div className="">
            <CourseInfo />
            <ClientFeedback />
          </div>

          {/*  */}
          {/* <NewsLetterSubscribe /> */}
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default page;
