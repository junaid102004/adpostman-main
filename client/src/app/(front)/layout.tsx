"use client";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Sidebar from "@/components/common/Sidebar";
import { useEffect, useState } from "react";
import { Bounce, ToastContainer } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";
import { useAppDispatch } from "@/lib/hooks";
import { updateSettings } from "@/lib/features/theme/themeSlice";
import { updateConstantData } from "@/lib/features/constantData/constantDataSlice"
import { updateUser } from "@/lib/features/user/userSlice";
import "react-toastify/dist/ReactToastify.css";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    (async () => {
      const { data } = await AxiosHelper.getData("settings/1");
      if (data.status) dispatch(updateSettings(data?.data));
    })();

    (async () => {
      const { data } = await AxiosHelper.getData("profile");

      if (data.status) dispatch(updateUser(data.data));
    })();
    (async () => {
      const { data } = await AxiosHelper.getData("constant-list");
      if (data) dispatch(updateConstantData(data));
    })();
  }, [dispatch]);

  return (
    <div className="min-h-full">
      <Header setOpen={setOpen} />
      <main>
        <Sidebar open={open} setOpen={setOpen} />
        <div>{children}</div>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          closeOnClick={true}
          pauseOnHover={true}
          draggable={true}
          theme="light"
          transition={Bounce}
        />
      </main>
      <Footer />
    </div>
  );
}
