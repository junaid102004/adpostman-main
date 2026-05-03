import React, { useEffect, useState } from "react";
import AdPreview from "@/components/common/AdPreview";
import BusinessPreview from "@/components/common/BusinessPreview";
import { MaterialSymbolsInfoOutline } from "@/icons/MaterialSymbolsCalendarToday";
import { useAppSelector } from "@/lib/hooks";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";
import { useRouter } from "next/navigation";

interface Step6Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step6: React.FC<Step6Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const router = useRouter()
  const { ad } = useAppSelector(
     (store: { advertise: { ad: any } }) => store.advertise
   );
  const { business } = useAppSelector((store) => store?.business);
  const selectedData = headingType === 1 ? ad : business;

  const handleSave = async () => {
    if (selectedData?._id !== null) {
      try {
        // const payload = {
        //   add_ad_id: selectedData?.id,
        // };
        const url = headingType === 1 ? `createAdspreview/6/${ad?._id}` : `createBusinessPreview/6/${business?._id}`;
        const { data } = await AxiosHelper.postData(url, []);
        if (data && data.status) {
          toast.success(data.message);
          router.push('my-ads')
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
      toast.error("Something went wrong, please try again later!");
    }
  };

  useEffect(() => {
    if (triggerApiCall) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall]);

  return (
    <div className="mb-12 px-3 border rounded-[12px] shadow-allside md:p-4 bg-white">
      <div className="flex flex-row gap-2 mt-2  justify-start items-center">
        <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
          <span className="text-theme text-[16px] font-medium">6</span>
        </div>
        <h3 className="text-center text-[18px] font-figtree font-extrabold  text-theme">
          {headingType == 2 ? "Business Preview" : "Ad Preview"}
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>
      <div className="mt-4">
        <p className="text-theme">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's . Ipsum has
          been the industry's .
        </p>
      </div>

      <div className="mt-12 w-full flex justify-center max-h-[500px] overflow-y-auto">
        <div className="w-[95%] md:w-[90%] flex justify-center md:px-4 py-2 ">
          {headingType == 1 && <AdPreview prevData={selectedData} />}
          {headingType == 2 && <BusinessPreview prevData={selectedData} />}
        </div>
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

export default Step6;
