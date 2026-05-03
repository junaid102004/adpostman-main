"use client";

import "react-toastify/dist/ReactToastify.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import { updateUser, logout } from "@/lib/features/user/userSlice";
import AxiosHelper from "@/helper/AxiosHelper";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLogin } = useAppSelector((store) => store?.user);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await AxiosHelper.getData("profile");

        if (data.status) {
          dispatch(updateUser(data.data));
        } else {
          dispatch(logout());
          router.replace("login");
        }
      } catch (error) {
        dispatch(logout());
        router.replace("login");
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [dispatch, router]);

  if (checkingAuth) {
    return (
      <div className="bg-theme w-full h-screen fixed top-0 left-0 z-[2147483647] overflow-hidden">
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center">
            <div className="loader theme w-32 h-20 border-4 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-theme-orange mt-16 tracking-widest animate-pulse">Loading, please wait...</p>
          </div>
        </div>
      </div>
    ); 
  }

  return children;
}
