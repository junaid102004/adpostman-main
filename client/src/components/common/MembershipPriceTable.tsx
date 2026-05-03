import React, { useState, useEffect } from "react";
import { RightTick } from "@/icons/MaterialSymbolsCalendarToday";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import { useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { initializePayment, loadRazorpay } from "@/lib/features/PaymentGateway";

interface PriceTableProps {
  type: any;
  dataArray: {
    id: number;
    name: string;
    price: string;
    description: string;
    features: string[];
  }[];
}



const MembershipPriceTable: React.FC<PriceTableProps> = ({
  type = 1,
  dataArray,
}: {
  type?: any;
  dataArray?: any;
}) => {
  const router = useRouter();
  const { favicon, application_name } = useSelector((store: any) => store.theme.settings);
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const [priceArray, setPriceArray] = useState(dataArray);
  const [loading, setLoading] = useState(false);
  const [currentPlanCliked, setCurrentPlanCliked] = useState(-1);

  useEffect(() => {
    setPriceArray(dataArray);
  }, [type, dataArray]);

  const handlePaymentInitiation = async (price: any, index: number) => {
    setCurrentPlanCliked(index);
    setLoading(true);

    try {
      if (!isLogin) {
        toast.error("Login First to Buy Plan");
        setLoading(false);
        setCurrentPlanCliked(-1);
        return router.push("/login");
      }

      await loadRazorpay();

      const { data } = await AxiosHelper.postData("plan-purchase", {
        plan_id: price._id,
        type: type,
      });

      if (data?.status) {
        initializePayment({
          amount: data.data.amount,
          currency: "INR",
          order_id: data?.data?.razorpay_order_id,
          description: `Purchase of  Plan`,
          planId: data.data.entity_id,
          favicon: favicon,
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
      } else {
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
      {priceArray?.map((price: any, index: number) => (
        <div
          key={index + price.id}
          className="flex flex-col justify-between w-full px-4 sm:px-6 pt-7 pb-14 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-[17px] border border-transparent hover:border hover:border-theme-orange shadow-allside "
        >
          <div>
            <h3 className="mb-4 text-3xl font-semibold text-theme">
              {price.name}
            </h3>
            <p className="text-sub-theme sm:text-lg dark:text-gray-400">
              {price.description}
            </p>
            <div className="flex justify-center items-end mt-6 mb-14">
              <span className="text-6xl font-semibold text-theme leading-0 flex">
                <span className="text-[20px] font-medium self-center pr-1.5">
                  ₹
                </span>
                {type === 2 ? price?.yearly?.price : price?.monthly?.price}
              </span>
              <span className="text-gray-500 dark:text-gray-400 relative -top-1">
                / {type === 2 ? "year" : "month"}
              </span>
            </div>
            <ul
              role="list"
              className="mb-8 space-y-4 text-sm sm:text-base text-left text-sub-theme"
            >
              {price?.features &&
                Object.keys(price.features).map((key, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <RightTick color={"#FF8267"} />
                    <span>{price.features[key].description}</span>
                  </li>
                ))}
            </ul>
          </div>
          <div className="mt-5 self-end justify-self-end flex flex-col items-center justify-end max-w-[208px] w-full mx-auto">
            {((type === 2 ? price?.yearly?.price : price?.monthly?.price) > 0) ? (
              <button
                onClick={() => handlePaymentInitiation(price, index)}
                disabled={loading && index === currentPlanCliked}
                className="w-full outline-none text-theme hover:text-white hover:bg-theme-orange border border-theme-orange font-medium rounded-lg px-5 py-2.5 text-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading && index === currentPlanCliked
                  ? "Processing..."
                  : "Buy Now"}
              </button>
            ) : (
              <button
                disabled
                className="w-full outline-none text-gray-400 bg-gray-200 border border-gray-300 font-medium rounded-lg px-5 py-2.5 text-center cursor-not-allowed"
              >
                Free
              </button>
            )}
          </div>
        </div>
      ))}
    </>
  );
};

export default MembershipPriceTable;
