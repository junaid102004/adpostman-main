"use client";

import React, { useCallback, useEffect, useState } from "react";
import GreyButton from "@/components/common/GreyButton";
import { IoSettingsOutline } from "react-icons/io5";
import { VscSettings } from "react-icons/vsc";
import { HiShoppingCart } from "react-icons/hi";
import { FaStar } from "react-icons/fa";
import { GrCompliance } from "react-icons/gr";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import socket from "@/utils/socket";
import AxiosHelper from "@/helper/AxiosHelper";
import moment from "moment";

const page = () => {
  const user = useSelector((state: RootState) => state?.user?.user);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch unread notifications from the server
  const fetchNotifications = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const { data } = await AxiosHelper.getData(`get-allnotification`);
      setNotifications(data?.data || []);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
      setError("Failed to load notifications. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Setup socket connection and event listeners
  const setupSocketListeners = useCallback(() => {
    if (!user?._id) return;

    // Authenticate socket with user ID
    socket.auth = { userId: user._id };
    socket.connect();

    // Notify server of user connection
    socket.emit("user_connected", user._id);

    // Handle incoming notifications
    const handleNewNotification = (newNotif: Notification) => {
      setNotifications((prev) => [...prev, newNotif]);
    };

    socket.on("new_notification", handleNewNotification);

    return () => {
      socket.off("new_notification", handleNewNotification);
      socket.disconnect();
    };
  }, [user?._id]);

  // Initialize component
  useEffect(() => {
    // Fetch initial notifications
    fetchNotifications();

    // Setup socket and return cleanup
    const cleanupSocket = setupSocketListeners();

    return cleanupSocket;
  }, [fetchNotifications, setupSocketListeners]);

  const getNotificationIcon = (type?: string) => {
    switch (type) {
      case "order":
        return <HiShoppingCart className="text-5xl text-yellow-700" />;
      case "review":
        return <FaStar className="text-5xl text-yellow-400" />;
      case "compliance":
        return <GrCompliance className="text-5xl text-green-500" />;
      default:
        return (
          <svg
            className="w-[60px] h-[60px]"
            viewBox="0 0 500.34 500.34"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m140.34 484 333.6-220-237.6-237.6-220 333.6z"
              fill="#ed5b3a"
            />
            {/* ... rest of your SVG paths ... */}
          </svg>
        );
    }
  };
  return (
    <div className="flex flex-col w-full md:px-8">
      <div className="flex w-full flex-col mt-12 gap-4">
        <div className="flex justify-between mb-2">
          <div className="px-4">
            <h1 className="font-figtree text-theme font-bold text-[24px]">
              Notifications
            </h1>
          </div>
          <div>
            <h1 className="text-sub-theme text-[17px] font-figtree font-medium">
              Mark all as read
            </h1>
          </div>
        </div>
        <div className=" flex border-t-2 border-b-2 flex-wrap md:flex-nowrap border-gray-300">
          <div className="flex px-0.5 xs:px-5 w-full items-center  justify-between md:justify-normal md:gap-[70px] mt-3 mb-3">
            <div className="flex items-center">
              <h3 className="text-sub-theme font-figtree font-semibold text-sm xs:text-[16px] cxs:text-[18px]">
                Inbox
              </h3>
              <div className="rounded-md border text-[11px] text-sub-theme  bg-gray-100 w-[20px] h-[20px] flex items-center justify-center ml-1.5 xs:ml-3">
                {/* {notifications.filter((notify: any) => notify?.isRead === true)} */}
              </div>
            </div>
            <div className="flex items-center">
              <h3 className="text-sub-theme font-figtree font-semibold text-sm xs:text-[16px] cxs:text-[18px]">
                Following
              </h3>
              <div className="rounded-md text-[11px] border text-sub-theme bg-gray-100 w-[20px] h-[20px] flex items-center justify-center ml-1.5 xs:ml-3">
                0
              </div>
            </div>
            <div className=" border-sub-theme">
              <div className="flex items-center">
                <h3 className=" font-figtree font-semibold text-sm xs:text-[16px] cxs:text-[18px] text-blue-500  ">
                  All
                </h3>
                <div className="rounded-md text-[12px] text-white bg-[#ee534e] w-[30px] h-[20px] flex items-center justify-center ml-1.5 xs:ml-3">
                  {notifications?.length}
                </div>
              </div>
            </div>
            <h3 className="text-sub-theme font-figtree font-semibold text-sm xs:text-[16px] cxs:text-[18px]">
              Archive
            </h3>
          </div>
          <div className="pl-4 md:pl-0 flex md:pr-8 md:justify-end items-center mt-3 mb-3 gap-3">
            <VscSettings className="text-2xl text-black" />
            <IoSettingsOutline className="text-2xl text-black" />
          </div>
          <div></div>
        </div>
        {/* <div className="col-span-12 mb-12 flex justify-center items-center gap-7">
        <img src="images/notification_image.png" alt="" />
      </div> */}
      </div>
      <div className="w-full h-[200px] bg-gray-200"></div>
      {notifications.length === 0 ? (
        <div className="w-full h-[200px] flex items-center justify-center text-gray-500">
          No new notifications
        </div>
      ) : (
        <div className="flex flex-col mt-8  w-full">
          {notifications?.map((notification: any) => (
            <div className="flex  w-full items-center mt-5 pb-3 ">
              <div className="w-[60px] h-[60px] self-start">
                <svg
                  enable-background="new 0 0 500.34 500.34"
                  viewBox="0 0 500.34 500.34"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="m140.34 484 333.6-220-237.6-237.6-220 333.6z"
                    fill="#ed5b3a"
                  />
                  <path
                    d="m291.54 131.2-223.2 224-11.2-11.2 189.6-258.4z"
                    fill="#eadaea"
                  />
                  <g fill="#d32a0f">
                    <path d="m153.94 471.2c7.2 7.2 8 18.4 1.6 24.8-6.4 6.4-17.6 5.6-24.8-1.6l-124.8-124.8c-7.2-7.2-8-18.4-1.6-24.8 6.4-6.4 17.6-5.6 24.8 1.6z" />
                    <path d="m490.74 247.2c7.2 7.2 8 18.4 1.6 24.8-6.4 6.4-17.6 5.6-24.8-1.6l-237.6-237.6c-7.2-7.2-8-18.4-1.6-24.8 6.4-6.4 17.6-5.6 24.8 1.6z" />
                    <path d="m369.14 434.4-52.8 38.4c-39.2 28.8-94.4 20-123.2-19.2l-4.8-7.2c-28.8-39.2-20-94.4 19.2-123.2l52.8-38.4c39.2-28.8 94.4-20 123.2 19.2l4.8 7.2c28.8 39.2 20 95.2-19.2 123.2zm-141.6-82.4c-24 16.8-28.8 50.4-12 74.4l5.6 7.2c16.8 24 50.4 28.8 74.4 12l52.8-38.4c24-16.8 28.8-50.4 12-74.4l-4.8-7.2c-16.8-24-50.4-28.8-74.4-12z" />
                    <path d="m238.74 28-2.4-1.6-7.2 10.4z" />
                    <path d="m89.14 432 51.2 52 333.6-220-108-108.8z" />
                  </g>
                  <path
                    d="m429.94 138.4c-3.2 0-5.6-4.8-5.6-8 0-3.2 2.4-8 5.6-8h64.8c3.2 0 5.6 4.8 5.6 8 0 3.2-2.4 8-5.6 8z"
                    fill="#f29233"
                  />
                  <path
                    d="m429.14 87.2c-2.4 2.4-7.2.8-9.6-1.6-2.4-2.4-4-7.2-1.6-9.6l45.6-45.6c2.4-2.4 7.2-.8 9.6 1.6 2.4 2.4 4 7.2 1.6 9.6z"
                    fill="#f29233"
                  />
                  <path
                    d="m361.94 70.4c0 3.2 4.8 5.6 8 5.6 3.2 0 8-2.4 8-5.6v-64.8c0-3.2-4.8-5.6-8-5.6-3.2 0-8 2.4-8 5.6z"
                    fill="#f29233"
                  />
                </svg>
              </div>
              <div className="flex pl-6 flex-col w-full ">
                <div className="flex flex-wrap justify-between w-full">
                  <div>
                    <h4 className="md:text-[25px] text-[20px] font-lexend font-bold ">
                      {notification.title}
                    </h4>{" "}
                  </div>
                  <div className="flex justify-end ">
                    <h4 className="text-sub-theme font-figtree font-medium text-[14px] md:text-[20px]">
                      {/* {new Date(notification?.createdAt).toLocaleDateString()} */}
                      {moment(notification?.createdAt).fromNow()}
                    </h4>
                  </div>
                </div>
                <div className="flex flex-wrap md:w-[80%]">
                  <p className=" text-sub-theme font-figtree md:text-[22px] text-[16px] leading-tight">
                    {notification?.message}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {/* <div className="flex  w-full items-center mt-5 pb-3 ">
          <div className="w-[60px] h-[60px] self-start">
            <GrCompliance className="text-5xl text-green-500" />
          </div>
          <div className="flex pl-6 flex-col w-full ">
            <div className="flex flex-wrap justify-between w-full">
              <div>
                <h4 className="md:text-[25px] text-[20px] font-lexend font-bold ">
                  Order Tweaked!
                </h4>{" "}
              </div>
              <div className="flex justify-end ">
                <h4 className="text-sub-theme font-figtree font-medium text-[14px] md:text-[20px]">
                  9 days ago
                </h4>
              </div>
            </div>
            <div className="flex flex-wrap md:w-[80%]">
              <p className=" text-sub-theme font-figtree md:text-[22px] text-[16px] leading-tight">
                Last chance to add a little extra to your tuesday delivery Last
                chance to add a little extra to your tuesday delivery Last
                chance to add a little extra to your tuesday delivery
              </p>
            </div>
          </div>
        </div> */}
          {/* <div className="flex  w-full items-center mt-5 pb-3 ">
          <div className="w-[60px] h-[60px] self-start">
            <HiShoppingCart className="text-5xl text-yellow-700" />
          </div>
          <div className="flex pl-6 flex-col w-full ">
            <div className="flex flex-wrap justify-between w-full">
              <div>
                <h4 className="md:text-[25px] text-[20px] font-lexend font-bold ">
                  Fresh Flavour Unveiled!
                </h4>{" "}
              </div>
              <div className="flex justify-end ">
                <h4 className="text-sub-theme font-figtree font-medium text-[14px] md:text-[20px]">
                  9 days ago
                </h4>
              </div>
            </div>
            <div className="flex flex-wrap md:w-[80%]">
              <p className=" text-sub-theme font-figtree md:text-[22px] text-[16px] leading-tight">
                Last chance to add a little extra to your tuesday delivery Last
                chance to add a little extra to your tuesday delivery Last
                chance to add a little extra to your tuesday delivery
              </p>
            </div>
          </div>
        </div> */}
          {/* <div className="flex  w-full items-center mt-5 pb-3 ">
          <div className="w-[60px] h-[60px] self-start">
            <FaStar className="text-5xl text-yellow-400" />
          </div>
          <div className="flex pl-6 flex-col w-full ">
            <div className="flex flex-wrap justify-between w-full">
              <div>
                <h4 className="md:text-[25px] text-[20px] font-lexend font-bold ">
                  Taste Satisfaction!
                </h4>{" "}
              </div>
              <div className="flex justify-end ">
                <h4 className="text-sub-theme font-figtree font-medium text-[14px] md:text-[20px]">
                  9 days ago
                </h4>
              </div>
            </div>
            <div className="flex flex-wrap md:w-[80%]">
              <p className=" text-sub-theme font-figtree md:text-[22px] text-[16px] leading-tight">
                Last chance to add a little extra to your tuesday delivery Last
                chance to add a little extra to your tuesday delivery Last
                chance to add a little extra to your tuesday delivery
              </p>
            </div>
          </div>
        </div> */}
        </div>
      )}
    </div>
  );
};

export default page;
