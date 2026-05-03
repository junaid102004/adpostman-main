import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../lib/store";
import socket from "@/utils/socket";
import dummyUser from "../../../public/images/user.svg";
import AxiosHelper from "@/helper/AxiosHelper";
import Link from "next/link";
interface DashboardHeaderProps {
  title?: string;
  notifications?: NotificationItem[];
}

interface NotificationItem {
  _id: string;
  receiverId: string;
  receiverType: string;
  message: string;
  type?: string;
  isRead?: Boolean;
  senderId: string;
}

const Header: React.FC<DashboardHeaderProps> = ({ title = "Dashboard" }) => {
  const user = useSelector((state: RootState) => state.user.user);

  const [notification, setNotification] = useState<Notification[]>([]);

  const loadNotification = async () => {
    try {
      const { data } = await AxiosHelper.getData(
        `get-ureadnotification?userId=${user?._id}`
      );

      console.log("get-ureadnotification", data.data);
      setNotification(data.data.filter(((notify:any) => notify?.isRead === true)));
      // socket.emit('mark_read', { sender: receiver._id, receiver: user._id });
    } catch (error) {
      console.error("Error loading chat:", error);
    }
  };
  useEffect(() => {
    const fetchNotifications = async () => {
      await loadNotification();
    };

    fetchNotifications();

    if (user?._id) {
      socket.auth = { userId: user._id };
      socket.connect();
      socket.emit("user_connected", user._id);
    }

    socket.on("new_notification", (newNotif: Notification) => {
      setNotification((prev) => [...prev, newNotif]);
    });

    return () => {
      socket.off("new_notification");
      socket.disconnect();
    };
  }, [user]);

  return (
    <header className="bg-white shadow-allside rounded-[10px] overflow-hidden">
      {/* Top Section */}
      <div className="bg-[#F2F4F8]  flex gap-5 cxs:gap-10 md:gap-0 items-start md:items-center md:justify-between px-4 xs:px-6 pt-4 pb-7 border-b">
        {/* Title and Date */}
        <div>
          <h1 className="text-[18px] vxs:text-[20px] md:text-[23px] font-semibold text-theme">
            {title}
          </h1>
          <p className="text-[10px] vxs:text-xs md:text-[13px] text-sub-theme">
            17 July, 2024
          </p>
        </div>

        {/* Search and Actions */}
        <div className="flex flex-col-reverse md:flex-row items-end md:items-start w-full md:w-auto">
          <div className="mt-10 md:mt-0 flex items-center self-end md:self-auto justify-between md:justify-normal">
            {/* Search Bar */}
            <div className="relative mr-4 sm:mr-10 md:mr-[20px] cmd:mr-[50px]">
              <input
                type="text"
                placeholder="Search"
                className="pl-3 cmd:pl-5 pr-9 py-2 max-w-full md:max-w-[200px] smd:max-w-[238px] w-full bg-transparent border border-[#C6C6C680] rounded-lg text-sm focus:outline-none"
              />
              <span className="absolute right-2 cmd:right-4 top-2.5 text-gray-500">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16.8984 16.4167L11.8906 11.4089M1.875 7.23576C1.875 8.003 2.02612 8.76273 2.31973 9.47157C2.61334 10.1804 3.04369 10.8245 3.58621 11.367C4.12873 11.9095 4.7728 12.3399 5.48164 12.6335C6.19048 12.9271 6.95021 13.0782 7.71745 13.0782C8.48469 13.0782 9.24442 12.9271 9.95326 12.6335C10.6621 12.3399 11.3062 11.9095 11.8487 11.367C12.3912 10.8245 12.8216 10.1804 13.1152 9.47157C13.4088 8.76273 13.5599 8.003 13.5599 7.23576C13.5599 6.46852 13.4088 5.70879 13.1152 4.99995C12.8216 4.29111 12.3912 3.64705 11.8487 3.10452C11.3062 2.562 10.6621 2.13165 9.95326 1.83804C9.24442 1.54443 8.48469 1.39331 7.71745 1.39331C6.95021 1.39331 6.19048 1.54443 5.48164 1.83804C4.7728 2.13165 4.12873 2.562 3.58621 3.10452C3.04369 3.64705 2.61334 4.29111 2.31973 4.99995C2.02612 5.70879 1.875 6.46852 1.875 7.23576Z"
                    stroke="#3A4E5F"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
            </div>

            {/* Messages */}
            <div className="relative -top-0.5 flex gap-y-5 cxs:gap-y-0 flex-wrap cxs:flex-nowrap items-center md:items-start">
              <Link href={"/chats"} className="relative cxs:mr-4 sm:mr-10 md:mr-[20px] cmd:mr-[40px]  ">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.72266 12.9675H12.7227V10.9675H4.72266V12.9675ZM4.72266 9.96753H16.7227V7.96753H4.72266V9.96753ZM4.72266 6.96753H16.7227V4.96753H4.72266V6.96753ZM0.722656 20.9675V2.96753C0.722656 2.41753 0.918656 1.94653 1.31066 1.55453C1.70199 1.1632 2.17266 0.967529 2.72266 0.967529H18.7227C19.2727 0.967529 19.7437 1.1632 20.1357 1.55453C20.527 1.94653 20.7227 2.41753 20.7227 2.96753V14.9675C20.7227 15.5175 20.527 15.9885 20.1357 16.3805C19.7437 16.7719 19.2727 16.9675 18.7227 16.9675H4.72266L0.722656 20.9675Z"
                    fill="#898A8D"
                  />
                </svg>
                <span className="border border-1 border-[#fff] absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#F56363]"></span>
              </Link>

              {/* Notifications */}
              <Link
                href={"/notifications"}
                className="relative md:mr-[20px] cmd:mr-[40px]"
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.53034 1.77792C9.71711 1.31631 10.0375 0.920994 10.4504 0.642639C10.8633 0.364284 11.3499 0.215576 11.8478 0.215576C12.3458 0.215576 12.8324 0.364284 13.2453 0.642639C13.6582 0.920994 13.9786 1.31631 14.1653 1.77792C16.0138 2.28628 17.6442 3.38737 18.8063 4.91209C19.9684 6.43681 20.5978 8.30085 20.5978 10.2179V16.0892L22.8878 19.5242C23.0134 19.7124 23.0856 19.9312 23.0966 20.1573C23.1075 20.3833 23.0569 20.6081 22.9502 20.8076C22.8434 21.0072 22.6845 21.174 22.4904 21.2903C22.2962 21.4066 22.0741 21.468 21.8478 21.4679H16.1791C16.0286 22.5093 15.5079 23.4616 14.7125 24.1503C13.917 24.8391 12.9 25.2182 11.8478 25.2182C10.7956 25.2182 9.77867 24.8391 8.98322 24.1503C8.18777 23.4616 7.6671 22.5093 7.51659 21.4679H1.84784C1.62154 21.468 1.39947 21.4066 1.20533 21.2903C1.01119 21.174 0.852263 21.0072 0.745501 20.8076C0.638739 20.6081 0.588149 20.3833 0.599129 20.1573C0.610108 19.9312 0.682245 19.7124 0.807843 19.5242L3.09784 16.0892V10.2179C3.09784 6.18792 5.82284 2.79292 9.53034 1.77792ZM10.0803 21.4679C10.2094 21.8337 10.4488 22.1505 10.7655 22.3746C11.0822 22.5986 11.4605 22.7189 11.8485 22.7189C12.2364 22.7189 12.6148 22.5986 12.9314 22.3746C13.2481 22.1505 13.4875 21.8337 13.6166 21.4679H10.0791H10.0803ZM11.8478 3.96792C10.1902 3.96792 8.60053 4.6264 7.42843 5.79851C6.25632 6.97061 5.59784 8.56032 5.59784 10.2179V16.4679C5.5979 16.7148 5.52483 16.9562 5.38784 17.1617L4.18409 18.9679H19.5103L18.3066 17.1617C18.1701 16.9561 18.0974 16.7147 18.0978 16.4679V10.2179C18.0978 8.56032 17.4394 6.97061 16.2673 5.79851C15.0952 4.6264 13.5054 3.96792 11.8478 3.96792Z"
                    fill="#898A8D"
                  />
                </svg>
                {/* <span className="absolute -top-4 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-[#000] text-xs text-white font-bold">
                  {notification.length}
                </span> */}
                {notification.length !== 0 && (
                  <span className="border border-1 border-[#fff] absolute -top-2 -right-2 h-5 w-5 text-[10px] flex justify-center items-center rounded-full bg-[#F56363] text-white">
                    {notification.length > 9 ? "9+" : notification.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
          {/* User Info */}
          <div className="flex items-center space-x-3">
            <div className="flex flex-col xs:flex-row items-end xs:items-center space-x-2 cursor-pointer">
              <img
                src={user?.profile || dummyUser} // Replace with dynamic user avatar
                alt="User Avatar"
                className="w-[42px] h-[42px] border rounded-full object-cover"
              />
              <div>
                <p className="text-[12px] xs:text-sm md:text-base leading-tight font-medium text-theme capitalize">
                  {user?.name || "--"}
                </p>
                <p className="text-[8px] vxs:text-[9px] md:text-[10px] font-medium text-sub-theme">
                  Account type - Business
                </p>
              </div>
            </div>
            <div className="relative bottom-1">
              <svg
                width="13"
                height="7"
                viewBox="0 0 13 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5508 1.13883L6.51345 5.4856L1.47613 1.13883"
                  stroke="#857D7D"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb Section */}
      <div className="flex flex-col cmd:flex-row gap-2 cmd:gap-0 justify-between items-start cmd:items-center px-3 cxs:px-6 py-3 bg-theme text-sm text-white text-lexend">
        <div className="text-[14px] 2xl:text-[15px] flex items-center gap-x-[11px]">
          <span className="text-white">Home</span>
          <span>
            <svg
              width="6"
              height="9"
              viewBox="0 0 6 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.17187 0.722399C1.23816 0.659974 1.31704 0.610426 1.40393 0.576613C1.49083 0.542799 1.58404 0.525391 1.67818 0.525391C1.77232 0.525391 1.86552 0.542799 1.95242 0.576613C2.03932 0.610426 2.11819 0.659974 2.18448 0.722399L5.75 4.05251C5.81684 4.11443 5.86989 4.18809 5.90609 4.26925C5.9423 4.35041 5.96094 4.43747 5.96094 4.52539C5.96094 4.61331 5.9423 4.70037 5.90609 4.78153C5.86989 4.86269 5.81684 4.93635 5.75 4.99827L2.18448 8.32838C2.11819 8.39081 2.03932 8.44036 1.95242 8.47417C1.86552 8.50798 1.77232 8.52539 1.67818 8.52539C1.58404 8.52539 1.49083 8.50798 1.40393 8.47417C1.31704 8.44036 1.23816 8.39081 1.17187 8.32838C1.10503 8.26647 1.05198 8.1928 1.01578 8.11164C0.979577 8.03048 0.960938 7.94343 0.960938 7.85551C0.960938 7.76758 0.979577 7.68053 1.01578 7.59937C1.05198 7.51821 1.10503 7.44455 1.17187 7.38263L4.23822 4.52539L1.17187 1.66815C1.10503 1.60624 1.05198 1.53257 1.01578 1.45141C0.979577 1.37025 0.960938 1.2832 0.960938 1.19528C0.960938 1.10735 0.979577 1.0203 1.01578 0.939138C1.05198 0.857977 1.10503 0.784315 1.17187 0.722399Z"
                fill="white"
              />
            </svg>
          </span>
          <span
            className={
              title !== "Dashboard" ? "text-white" : "text-theme-orange"
            }
          >
            My Account
          </span>
          <span>
            {" "}
            {title !== "Dashboard" ? (
              <span>
                <svg
                  width="6"
                  height="9"
                  viewBox="0 0 6 9"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.17187 0.722399C1.23816 0.659974 1.31704 0.610426 1.40393 0.576613C1.49083 0.542799 1.58404 0.525391 1.67818 0.525391C1.77232 0.525391 1.86552 0.542799 1.95242 0.576613C2.03932 0.610426 2.11819 0.659974 2.18448 0.722399L5.75 4.05251C5.81684 4.11443 5.86989 4.18809 5.90609 4.26925C5.9423 4.35041 5.96094 4.43747 5.96094 4.52539C5.96094 4.61331 5.9423 4.70037 5.90609 4.78153C5.86989 4.86269 5.81684 4.93635 5.75 4.99827L2.18448 8.32838C2.11819 8.39081 2.03932 8.44036 1.95242 8.47417C1.86552 8.50798 1.77232 8.52539 1.67818 8.52539C1.58404 8.52539 1.49083 8.50798 1.40393 8.47417C1.31704 8.44036 1.23816 8.39081 1.17187 8.32838C1.10503 8.26647 1.05198 8.1928 1.01578 8.11164C0.979577 8.03048 0.960938 7.94343 0.960938 7.85551C0.960938 7.76758 0.979577 7.68053 1.01578 7.59937C1.05198 7.51821 1.10503 7.44455 1.17187 7.38263L4.23822 4.52539L1.17187 1.66815C1.10503 1.60624 1.05198 1.53257 1.01578 1.45141C0.979577 1.37025 0.960938 1.2832 0.960938 1.19528C0.960938 1.10735 0.979577 1.0203 1.01578 0.939138C1.05198 0.857977 1.10503 0.784315 1.17187 0.722399Z"
                    fill="white"
                  />
                </svg>
              </span>
            ) : (
              ""
            )}
          </span>
          {title !== "Dashboard" && (
            <span className="text-theme-orange">{title}</span>
          )}
        </div>
        <div className="w-full cmd:w-auto flex items-center justify-between cmd:justify-normal space-x-[20px] cxs:space-x-[25px]">
          <div className="text-white font-normal text-[13px] cxs:text-[15px] lg:text-[16px] 2xl:text-[17px] tracking-wide">
            Membership - Startup
          </div>
          <div className="text-white font-normal text-[10px] cxs:text-[11px] md:text-[12px] tracking-wide">
            Expires on 17 August, 2024 | 12:00 AM
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
