import React, { useState } from "react";
import { RightTick } from "@/icons/MaterialSymbolsCalendarToday";
import { useAppSelector } from "@/lib/hooks";
import { toast } from "react-toastify";
import { initializePayment, loadRazorpay } from "@/lib/features/PaymentGateway";
import AxiosHelper from "@/helper/AxiosHelper";
import { useRouter } from "next/navigation";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useSelector } from "react-redux";
import AdvertisementSelection from "./AdvertisementSelection";

const PromatingPrices = ({
  days,
  dataArray,
}: {
  days?: any;
  dataArray?: any;
}) => {
  const router = useRouter();
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const { favicon, application_name } = useAppSelector((store) => store.theme.settings);
  const [loading, setLoading] = useState(false);
  const [currentPlanCliked, setCurrentPlanCliked] = useState(-1);
  const [showModal, setShowModal] = useState(false);
  const [selectedAd, setSelectedAd] = useState<any>();
  const [currentPlan, setCurrentPlan] = useState<any>();


  const handleBuyNowClick = async (plan: any, index: number) => {
    if (!isLogin) {
      toast.error("Login First to Buy Plan");
      return router.push("/login");
    }
    setCurrentPlan(plan);
    setCurrentPlanCliked(index);
    setShowModal(true);
  };

  const handlePaymentInitiation = async () => {
    setLoading(true);
    try {
      await loadRazorpay();

      const { data } = await AxiosHelper.postData("promotion-plan-purchase", {
        plan_id: currentPlan._id,
        advertisement_id: selectedAd._id,
      });

      if(data?.status){
        initializePayment({
          amount: data.data.amount,
          currency: "INR",
          order_id: data?.data?.razorpay_order_id,
          description: `Purchase of promotion Plan`,
          planId: data.data.entity_id,
          favicon:favicon,             
          application_name: application_name,
          userData: user,
          router: router,
          onSuccess: () => {
            setLoading(false);
            setCurrentPlanCliked(-1);
            setShowModal(false);
            setSelectedAd(null);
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
      {Array.isArray(dataArray?.[days]) &&
        dataArray?.[days]?.map((plan: any, index: number) => (
          <div
            key={index}
            className="flex flex-col justify-between px-3 xs:px-6 cxs:px-2 xl:px-4 pt-7 pb-14 mx-auto w-full max-w-full lg:max-w-lg text-center text-gray-900 bg-white rounded-[17px] border border-transparent hover:border hover:border-theme-orange shadow-allside"
          >
            <div>
              <h3 className="mb-4 text-[27px] font-semibold text-theme">
                {plan?.name}
              </h3>
              <p className="text-sub-theme sm:text-[13px] dark:text-gray-400">
                {plan?.description}
              </p>
              <div className="flex justify-center items-end mt-6 mb-12">
                <span className="text-[40px] font-semibold text-theme leading-0 flex items-end leading-[1]">
                  <span className="text-[20px] font-medium self-center pr-1.5">
                    ₹
                  </span>
                  {plan?.price}
                </span>
                <span className="text-theme text-[15px] font-light dark:text-gray-400 ml-1">
                  for <b className="font-medium">{plan?.duration}</b> days
                </span>
              </div>
              <ul
                role="list"
                className="mb-8 space-y-4 text-sm cxs:text-[12px] font-medium text-left text-sub-theme"
              >
                {Array.isArray(plan?.features) &&
                  plan?.features?.map((feature: string, featureIndex: number) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <RightTick color={"#FF8267"} />
                      <span>{feature}</span>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="mt-5 self-end justify-self-end flex flex-col items-center justify-end max-w-[208px] w-full mx-auto">
              <button
                onClick={() => handleBuyNowClick(plan, index)}
                disabled={loading && index === currentPlanCliked}
                className="w-full text-theme hover:text-white hover:bg-theme-orange border border-theme-orange font-medium rounded-lg px-5 py-2.5 text-center"
              >
                {loading && index === currentPlanCliked
                  ? "Processing..."
                  : "Buy Now"}
              </button>
            </div>
          </div>
        ))}

      {/* Advertisement Selection Modal */}
      <AdvertisementSelection user={user} currentPlan={currentPlan} showModal={showModal} setSelectedAd={setSelectedAd} selectedAd={selectedAd} setShowModal={setShowModal} loading={loading} handlePaymentInitiation={handlePaymentInitiation} />
    </>
  );
};

export default PromatingPrices;