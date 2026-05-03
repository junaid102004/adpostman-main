import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";

export const loadRazorpay = () => {
  
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && (window as any).Razorpay) {
      return resolve(true);
    }
    const script = document.createElement("script");
    script.src = process.env.NEXT_PUBLIC_RAZORPAY_URL || (() => { throw new Error("NEXT_PUBLIC_RAZORPAY_URL is not defined"); })();
    script.async = true;
    script.onload = () => resolve(true);
    document.body.appendChild(script);
  });
};

export const initializePayment = async ({
  amount,
  currency,
  order_id,
  description,
  planId,
  favicon,                // ✅ Receive as parameters
  application_name,
  userData,
  router,
  onSuccess,
  onFailure,
}: {
  amount: number;
  currency: string;
  order_id: string;
  description: string;
  planId: string;
  favicon: string;
  application_name: string;
  userData: { email: string; mobile: string },
  router: any;
  onSuccess?: () => void;
  onFailure?: () => void;
}) => {

 
  try {
  
    const paymentOptions = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
      amount,
      currency,
      order_id,
      name: application_name || 'Adpostman',
      description,
      image: favicon || "/logo.png",
      handler: async (response: any) => {
        try {
          await AxiosHelper.postData("verify-payment", {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
          });
          toast.success("Payment completed successfully!");
          router.refresh();
          onSuccess?.();
        } catch (error) {
          toast.error("Payment verification failed");
          onFailure?.();
        }
      },
      prefill: {
        email: userData?.email||'',
        contact: userData?.mobile||'',
      },
      theme: { color: "#F37254" },
      notes: {
        planId,
      },
      "modal": {
        "ondismiss": function () {
          toast.error("Payment closed by user");
          onFailure?.();
        }
      }

    };

    const rzp = new (window as any).Razorpay(paymentOptions);

    rzp.on("payment.failed", (response: any) => {
      toast.error(`Payment failed: ${response.error.description}`);
      onFailure?.();
    });

    rzp.on("close", () => {
      toast.error("Payment closed by user");
      onFailure?.();
    });

    rzp.open();
  } catch (error: any) {
    toast.error(error.message || "Payment processing failed");
    onFailure?.();
  }
};

export default {
  loadRazorpay,
  initializePayment,
};
