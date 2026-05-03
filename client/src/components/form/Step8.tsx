import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TableSummary from "@/components/inputFields/TableSummary";
import { MaterialSymbolsInfoOutline } from "@/icons/MaterialSymbolsCalendarToday";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import { initialStateAd } from "@/lib/features/advertisement/advertisementSlice";
interface Step8Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step8: React.FC<Step8Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { ad } = useAppSelector((store) => store?.advertise);
  const { business } = useAppSelector((store) => store?.business);
  const selectedData = headingType === 1 ? ad : business;

  const handleSave = async () => {
    if (selectedData?.id !== null) {
      try {
        const payload = {
          add_ad_id: selectedData?.id,
        };
        const url = headingType === 1 ? "ad/step-eight" : "business/step-eight";
        const { data } = await AxiosHelper.postData(url, payload);
        if (data && data.status) {
          toast.success(data.message);
          dispatch(initialStateAd());
          headingType === 1 ? router.push("/ads") : router.push("/business");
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
          <span className="text-theme text-[16px] font-medium">8</span>
        </div>
        <h3 className="text-center text-[18px] font-figtree font-extrabold  text-theme">
          Summary
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>

      <div className="mt-4">
        <p className="text-sub-theme text-[16px] leading-6 font-lexend">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's . Ipsum has
          been the industry's .
        </p>
      </div>

      <div className="mt-12 flex flex-col justify-start">
        <label
          htmlFor="title"
          className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          <span>Order Summary</span>
          <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
        </label>
        <TableSummary />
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

export default Step8;
