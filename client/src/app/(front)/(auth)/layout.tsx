"use client";

import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();

  // Check if user is logged in
  const { isLogin } = useAppSelector((store) => store?.user);
  useEffect(() => {
    if (isLogin) {
      router.replace("dashboard");
    }
  }, [isLogin, router]);

  return children;
}
