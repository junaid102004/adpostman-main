import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AkarIconsDashboard, CampaignIcon, ClenderIcon, DocxPageIcon, FocusUserIcon, GoOutIcon, HelpIcon, HomeIcon, LogoutIcon, MultipleUserIcon, SettingIcon, StaticsIcon, TransectionIcon, UserIcon } from "@/icons/DashboardIcons";


interface SidebarProps {
  title: string;
  setTitle: (page: string) => void;
}

interface SidebarLink {
  label: string;
  href: string;
  icon?: React.ReactNode; // Optional icon support
}

const links: SidebarLink[] = [
  { label: "Dashboard", href: "/dashboard", icon: <AkarIconsDashboard /> },
  { label: "Profile", href: "/profile", icon: <HomeIcon /> },
  { label: "My Ads", href: "/my-ads", icon: <UserIcon /> },
  { label: "My Business", href: "/my-business", icon: <ClenderIcon /> },
  { label: "Favourites", href: "/favourites", icon: <FocusUserIcon /> },
  { label: "Chats", href: "/chats", icon: <GoOutIcon /> },
  {
    label: "Notifications",
    href: "/notifications",
    icon: <MultipleUserIcon />,
  },
  {
    label: "Subscriptions",
    href: "/subscriptions",
    icon: <DocxPageIcon />,
  },
  { label: "Statistics", href: "/statistics", icon: <StaticsIcon /> },
  {
    label: "Transactions",
    href: "/transactions",
    icon: <TransectionIcon />,
  },
  { label: "Champaigns", href: "/champaigns", icon: <CampaignIcon /> },
];

const bottomLinks: SidebarLink[] = [
  { label: "Settings", href: "/settings", icon: <SettingIcon /> },
  { label: "Help", href: "/help", icon: <HelpIcon /> },
  { label: "Logout", href: "/logout", icon: <LogoutIcon /> },
];

const Sidebar: React.FC <SidebarProps>= ({ title, setTitle }) => {
  const pathname = usePathname();
  useEffect(() => {
   if (pathname) {
    const link = links.find((link) => link.href === pathname);
    const bottomLink = bottomLinks.find((link) => link.href === pathname);
    if (link) {
      setTitle(link.label);
    }
    if (bottomLink) {
      setTitle(bottomLink.label);
    }
   }
  
  }, [])
  

  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div className="w-full bg-white border-r rounded-[10px] shadow-allside overflow-hidden">
      <div className="p-4 text-center  border-b bg-[#F2F4F8]">
        <div className="text-[20px] text-theme font-bold font-lexend">
          My Account
        </div>
        <p className="text-[16px] text-theme  font-lexend">Hi, John Doe</p>
      </div>
      <nav className="mt-4">
        <ul>
          {links.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                onClick={() => setTitle(link.label)}
                className={`mt-2 flex items-center text-theme px-2 xl:px-4 py-2 mx-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.href
                  ? "bg-[#F2F4F8] "
                    : "hover:bg-[#F2F4F8]"
                }`}
              >
                {link.icon && <span className="mr-4 lg:mr-2.5 xl:mr-4">{link.icon}</span>}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="my-12 flex items-center justify-center ">
        <div className="h-[200px] gap-3 w-[80%] bg-[#F2F4F8] rounded-[10px]  grid grid-cols-1">
          <div className="grid pt-6 items-start justify-center relative">
            <img
              src="/images/help-center.png"
              alt="logo"
              className="shadow-2xl shadow-gray-600 rounded-full absolute object-cover top-0 left-1/2 transform -translate-x-1/2  -translate-y-1/2"
            />
          </div>
          <div className="grid grid-cols-1 items-center justify-center -mt-2">
            <p className="text-[14px] text-[#302a1b] font-semibold text-center">Help Center</p>
            <p className="-mt-0.5 text-[12px] text-sub-theme px-2 font-medium text-center leading-snug">
              Having trouble in Finti. please contact us for more questions 
            </p>
          </div>
          <div className="flex items-baseline  justify-center h-[40px]">
            <div className="shadow-xl bg-white py-2 px-6 rounded-xl">
              <span className="text-[12px] font-semibold text-[#302a1b]">
                Go To Help Center
              </span>
            </div>
          </div>
        </div>
      </div>

      <nav className="mt-4">
        <ul>
          {bottomLinks.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className={`flex items-center text-theme px-4 py-2 mx-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.href
                    ? "bg-[#F2F4F8] "
                    : "hover:bg-[#F2F4F8]"
                }`}
              >
                {link.icon && <span className="mr-3">{link.icon}</span>}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-4 p-4 text-center">
        <label className="themeSwitcherTwo relative inline-flex cursor-pointer select-none items-center">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={handleCheckboxChange}
            className="sr-only"
          />
          <span className="label flex items-center text-sm font-medium text-black">
            Light
          </span>
          <span
            className={`slider mx-4 flex h-6 w-[60px] items-center rounded-full p-1 duration-200 ${
              isChecked ? "bg-[#212b36]" : "bg-[#CCCCCE]"
            }`}
          >
            <span
              className={`dot h-4 w-4 rounded-full bg-white duration-200 ${
                isChecked ? "translate-x-[36px]" : ""
              }`}
            ></span>
          </span>
          <span className="label flex items-center text-sm font-medium text-black">
            Dark
          </span>
        </label>
      </div>
      <div className="mt-4 p-4 text-center flex justify-center items-center">
        <img src="/images/store-button.png" alt="" className="w-full" />
      </div>
    </div>
  );
};

export default Sidebar;
