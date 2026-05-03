import React, { useEffect, useState } from "react";
import { InfoCard } from "@/components/common/CourseInfo";

import InputSelectField from "@/components/inputFields/InputSelectField";
import SmallCheckBox from "@/components/inputFields/SmallCheckBox";
import { MaterialSymbolsInfoOutline } from "@/icons/MaterialSymbolsCalendarToday";
import { useAppSelector } from "@/lib/hooks";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";

interface Step7Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step7: React.FC<Step7Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const { ad } = useAppSelector((store) => store?.advertise);
  const { business } = useAppSelector((store) => store?.business);
  const selectedData = headingType === 1 ? ad : business;
  const [checkBox, setCheckBox] = useState(false);
  const handleSave = async () => {
    if (selectedData?.id !== null) {
      try {
        const payload = {
          add_ad_id: selectedData?.id,
        };
        const url = headingType === 1 ? "ad/step-seven" : "business/step-seven";
        const { data } = await AxiosHelper.postData(url, payload);
        if (data && data.status) {
          toast.success(data.message);
          if (onApiResponse) {
            onApiResponse(true, data.message);
          }
        } else {
          toast.error(data.message);
          if (onApiResponse) {
            onApiResponse(false, "No location selected");
          }
        }
      } catch (error) {
        console.error("Error submitting form:", error);
      }
    } else {
      toast.error("Please Select all three(Country, State and City)");
    }
  };

  useEffect(() => {
    if (triggerApiCall) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall]);
  return (
    <div className="mb-12 border rounded-[12px] shadow-allside p-4 bg-white">
      <div className="flex flex-row gap-2  justify-start items-center">
        <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
          <span className="text-theme text-[16px] font-medium">7</span>
        </div>
        <h3 className="text-center text-[18px] font-figtree font-extrabold  text-theme">
          {headingType == 2 ? "Business Promotion" : "Ad Promotion"}
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>
      <div className="mt-4">
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's . Ipsum has
          been the industry's .
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 justify-center items-center gap-4">
        <div className="col-span-1">
          <InfoCard
            title="Free Course"
            description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's."
            isShowRadio={true}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-row justify-start items-center gap-4">
        <SmallCheckBox
          text={
            headingType == 2
              ? "Don’t want to Promote My Business"
              : "Don’t want to Promote My Ad"
          }
          currentState={checkBox}
          setCurrentState={setCheckBox}
        />
      </div>

      <div className="mt-8 mb-4 flex justify-end items-center">
        <button
          type="button"
          className="bg-theme text-white px-4 py-1 rounded-[4px]"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default Step7;
