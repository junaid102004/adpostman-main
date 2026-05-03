"use client";
import BlogSection from "@/components/home/BlogSection";
import Faqs from "@/components/home/Faqs";
import FeatureAds from "@/components/home/FeatureAdss";
import FeatureBusiness from "@/components/home/FeatureBusiness";
import FilterSearching from "@/components/home/FilterSearching";
import LatestAds from "@/components/home/LatestAds";
import LatestBusiness from "@/components/home/LatestBusiness";
import PopularCategory from "@/components/home/PopularCategory";
import PopularLocation from "@/components/home/PopularLocation";
import FeedBack1 from "@/components/home/FeedBack1";

import SubHeading from "@/components/home/SubHeading";
import Testimonials from "@/components/home/Testimonials";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";
import IconParkOutlineLoadingOne from "@/icons/IconParkOutlineLoadingOne";
import { useCallback, useEffect, useState } from "react";
import AxiosHelper from "@/helper/AxiosHelper";
import BannerSlider from "@/components/home/BannerSlider";
import Classified from "@/components/home/Classified";
import DownloadSection from "@/components/home/DownloadSection";
import FeedBack2 from "@/components/home/FeedBack2";
import SubscribeSection from "@/components/home/SubscribeSection";

export default function Home() {
  return (
    <>
      <BannerSlider />
      <section>
        <FilterSearching filterShow={true} />
      </section>
      <section>
        <FeatureAds />
      </section>
      <section>
        <FeatureBusiness />
      </section>
      <section>
        <PopularLocation />
      </section>
      <section>
        <PopularCategory />
      </section>
      <section>
        <LatestAds />
      </section>
      <section>
        <LatestBusiness />
      </section>

      <section>
        <FeedBack1 />
      </section>

      <section>
        <Classified />
      </section>

      <section>
        <DownloadSection />
      </section>

      <section className="bg-white">
        <Faqs />
      </section>
      <section className="bg-[#F2F4F8CC]">
        <BlogSection />
      </section>

      <section>
        <FeedBack2 />
      </section>

      <section>
        <Testimonials />
      </section>

      <section>
        <SubscribeSection />
      </section>
    </>
  );
}
