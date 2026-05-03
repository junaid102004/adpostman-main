import React, { useState } from "react";

import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";
import { toast } from "react-toastify";
import { initializePayment, loadRazorpay } from "@/lib/features/PaymentGateway";
import AxiosHelper from "@/helper/AxiosHelper";

interface AddOnProps {
  type?: number;
  dataArray?: any[];
}


const AddOnPricing: React.FC<AddOnProps> =  ({ 
  type = 1, 
  dataArray = [] 
}) => {

  const [currentTab, setCurrentTab] = useState(1);
  const router = useRouter();
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const { favicon, application_name } = useAppSelector((store) => store.theme.settings);
  const [loading, setLoading] = useState(false);
  const [currentPlanCliked, setCurrentPlanCliked] = useState(-1);

  const handleTabChange = (tab: number) => {
    setCurrentTab(tab);
  };

  const handlePaymentInitiation = async (plan: any, index: number) => {
    setCurrentPlanCliked(index);
    setLoading(true);

    try {
      if (!isLogin) {
        toast.error("Login First to Buy Add-On  Plan");
        setLoading(false);
        setCurrentPlanCliked(-1);
        return router.push("/login");
      }

      await loadRazorpay();

      const { data } = await AxiosHelper.postData("addon-plan-purchase", {
        plan_id: plan._id,
      });
     
      if(data?.status){
        initializePayment({
          amount: data.data.amount,
          currency: "INR",
          order_id: data?.data?.razorpay_order_id,
          description: `Purchase of Add-On Plan`,
          planId: data.data.entity_id,
          favicon:favicon,             
          application_name: application_name,
          userData: user,
          router: router,
          onSuccess: () => {
            setLoading(false);
            setCurrentPlanCliked(-1);
          },
          onFailure: () => {
            setLoading(false);
            setCurrentPlanCliked(-1);
          },
        });
    }else{
      throw new Error(data?.message || "Failed to initialize payment gateway");
    }
    } catch (error: any) {
      setLoading(false);
      setCurrentPlanCliked(-1);
      toast.error(error.message || "An error occurred");
    }
  };

  return (
    <>
      <div className="rounded-[17px] shadow-allside overflow-hidden bg-white">
        <div className="text-[20px] font-medium text-center text-gray-500 ">
          <ul className="grid grid-cols-3 text-base md:text-lg lg:text-[20px] font-medium text-center ">
          {/* {priceArray?.map((data, index) => ( */}
          {dataArray? Object.keys(dataArray).map((key, index) => (
            <li
              className={` ${currentTab === index + 1  ? "bg-theme" : "bg-[#E3E3E3]"}`}
            >
              <button
                type="button"
                className={`inline-block px-1 md:px-2 py-3 lg:px-4 lg:py-4  ${currentTab ===  index + 1 ? "text-white" : "text-theme"
                  }`}
                onClick={() => handleTabChange(index + 1)}
              >
               
                {type == 2 ? key  : key +' Ads'  }
              </button>
            </li>
          )): null}
          </ul>
        </div>
        {/* dataArray[key].name  */}
        {dataArray? Object.keys(dataArray).map((key:any, index) => (
          currentTab == (index + 1) && (
        <div className="flex flex-col pt-7 pb-14 mx-auto max-w-lg text-center text-gray-900">
          <h3 className="mb-1.5 text-[40px] font-figtree font-extrabold text-theme">{type == 1 ? "Extra Ads" : "Extra Life"}</h3>
          <p className="max-w-[250px] mx-auto text-sub-theme sm:text-lg leading-tight font-medium">
          { dataArray[key]?.description }
          </p>
          <div className="flex justify-center items-baseline mt-5 mb-9">
            <span className="mr-1.5 text-[55px] leading-[1] font-semibold text-theme flex"><span className="text-[24px] text-theme self-center font-normal mr-1">₹</span>{ dataArray[key]?.price }</span>
            <div className="self-end relative bottom-1">
              {(type == 1) && (
                <span className="text-theme font-light text-[20px]">
                  for <b className="font-medium">{ dataArray[key]?.ads_balance }</b> ads
                </span>
              )}
              {type == 2 && (
                <span className="text-theme font-light text-[20px]">
                  for <b className="font-medium">{ dataArray[key]?.duration }</b> Days 
                </span>
              )}
            </div>
          </div>
    
          <div className="mt-5 px-6 md:px-0 self-end justify-self-end flex flex-col items-center justify-end max-w-[282px] w-full mx-auto">
            <button
             onClick={() => handlePaymentInitiation(dataArray[key], index)}
             disabled={loading && index === currentPlanCliked}
              className="w-full text-theme hover:text-white hover:bg-theme-orange border border-theme-orange font-medium rounded-lg px-5 py-2.5 text-center"
            >
             {loading && index === currentPlanCliked
                ? "Processing..."
                : "Buy Now"}
            </button>
          </div>
        </div>
        )
        )): null}
      </div>
    </>
  );
};

export default AddOnPricing;
