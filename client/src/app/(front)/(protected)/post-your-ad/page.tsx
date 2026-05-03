"use client";

import React, { useState, useEffect, useRef } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import Steps from "@/components/form/Steps";
import Step1 from "@/components/form/Step1";
import Step2 from "@/components/form/Step2";
import Step3 from "@/components/form/Step3";
import Step4 from "@/components/form/Step4";
import Step5 from "@/components/form/Step5";
import Step6 from "@/components/form/Step6";
import Step7 from "@/components/form/Step7";
import Step8 from "@/components/form/Step8";
import GreyButton from "@/components/common/GreyButton";
import OrangeButton from "@/components/common/OrangeButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import {
  MdiArrowRightThin,
  MdiArrowLeftThin,
} from "@/icons/MaterialSymbolsCalendarToday";
import AxiosHelper from "@/helper/AxiosHelper";
import { useAppDispatch } from "@/lib/hooks";
import { updateAd } from "@/lib/features/advertisement/advertisementSlice";
import { pageAPI } from "@/constant/common";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import useFetchApiData from "@/hooks/useFetchApiData";

const page = () => {
  const dispatch = useAppDispatch();
  const [currentStep, setCurrentStep] = useState(1);
  const stepOneApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepTwoApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepThreeApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepFourApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepFiveApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepSixApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepSevenApiRef = useRef<(() => Promise<void>) | null>(null);
  const stepEightApiRef = useRef<(() => Promise<void>) | null>(null);
  const [apiSuccess, setApiSuccess] = useState<boolean | null>(null);
  const [apiMessage, setApiMessage] = useState<string>("");


  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await AxiosHelper.getData(`getAdvertisementPreview`);
        if (data?.data?.step) setCurrentStep(data?.data?.step + 1);
        if (data?.status) dispatch(updateAd(data?.data));
      } catch (error) {
        console.error("Error fetching featured advertisements:", error);
      }
    };

    fetchData();
  }, [apiSuccess]);

  const handleStepButtonClick = () => {
    if (stepOneApiRef.current && currentStep === 1) {
      stepOneApiRef.current();
    }
    if (stepTwoApiRef.current && currentStep === 2) {
      stepTwoApiRef.current();
    }
    if (stepThreeApiRef.current && currentStep === 3) {
      stepThreeApiRef.current();
    }
    if (stepFourApiRef.current && currentStep === 4) {
      stepFourApiRef.current();
    }
    if (stepFiveApiRef.current && currentStep === 5) {
      stepFiveApiRef.current();
    }
    if (stepSixApiRef.current && currentStep === 6) {
      stepSixApiRef.current();
    }
    if (stepSevenApiRef.current && currentStep === 7) {
      stepSevenApiRef.current();
    }
    if (stepEightApiRef.current && currentStep === 8) {
      stepEightApiRef.current();
    }
  };

  const handleApiResponse = (status: boolean, message: string) => {
    setApiSuccess(status);
    setApiMessage(message);
  };

  useEffect(() => {
    if (apiSuccess === true) {
      setCurrentStep(currentStep + 1);
    }
    return () => {
      setApiSuccess(false);
      setApiMessage("");
    };
  }, [apiSuccess]);

  const handleButtonClick = () => {
    handleStepButtonClick();
    if (currentStep === 4) {
      setCurrentStep(currentStep + 1);
    }
  };
  // useEffect(()=>{
  //   console.log("currentrefof1",stepOneApiRef.current);
  // },[stepOneApiRef])

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.postyourad1} />

      <div className="custom-container mx-auto section-gap">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Post Your <span className="text-theme-orange">Free Ad</span> Here
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 mb-28 flex justify-center items-center w-full">
          <Steps currentStep={currentStep} />
        </div>

        {/* Step 1 start*/}
        {currentStep === 1 && (
          <Step1
            triggerApiCall={(apiCallFn) => (stepOneApiRef.current = apiCallFn)}
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 1 end */}

        {/* Step 2 start */}
        {currentStep === 2 && (
          <Step2
            triggerApiCall={(apiCallFn) => (stepTwoApiRef.current = apiCallFn)}
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 2 end */}

        {/* Step 3 start */}
        {currentStep === 3 && (
          <Step3
            triggerApiCall={(apiCallFn) =>
              (stepThreeApiRef.current = apiCallFn)
            }
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 3 end */}

        {/* Step 4 start */}
        {currentStep === 4 && (
          <Step4
            triggerApiCall={(apiCallFn) => (stepFourApiRef.current = apiCallFn)}
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 4 end */}

        {/* Step 5 start */}
        {currentStep === 5 && (
          <Step5
            triggerApiCall={(apiCallFn) => (stepFiveApiRef.current = apiCallFn)}
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 5 end */}

        {/* Step 6 start */}
        {currentStep === 6 && (
          <Step6
            triggerApiCall={(apiCallFn) => (stepSixApiRef.current = apiCallFn)}
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 6 end */}

        {/* Step 7 start */}
        {currentStep === 7 && (
          <Step7
            triggerApiCall={(apiCallFn) =>
              (stepSevenApiRef.current = apiCallFn)
            }
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 7 end */}

        {/* Step 8 start */}
        {currentStep === 8 && (
          <Step8
            triggerApiCall={(apiCallFn) =>
              (stepEightApiRef.current = apiCallFn)
            }
            onApiResponse={handleApiResponse}
          />
        )}
        {/* Step 8 end */}

        <div className="mb-12 flex flex-wrap flex-row justify-between gap-3 items-center px-4">
          <GreyButton
            text={"Back"}
            disabled={currentStep === 1}
            icon={
              <MdiArrowLeftThin
                color={currentStep === 1 ? "#C8C4C4" : "#FF8267"}
              />
            }
            onClick={() => setCurrentStep(currentStep - 1)}
          />
          <OrangeButton
            text={currentStep === 8 ? "Proceed to Payment" : "Continue"}
            icon={<MdiArrowRightThin />}
            onClick={handleButtonClick}
          />
        </div>
        <FeaturedBusinessCardSlider />

        <div className="section-gap">
          {/* Advertise Your Business */}
          <div className="">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>
          <FeaturedAdsCardSlider />
          {/* Free Course & what our users say */}
          <div className="mb-12">
            <CourseInfo />
            <ClientFeedback />
          </div>

          {/*  */}
          <NewsLetterSubscribe />
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default page;
