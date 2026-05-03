import React, { useEffect, useRef, useState, ReactNode } from "react";

// Hook to handle outside click for dropdown close
const useClickOutside = (handler: () => void) => {
  const domNode = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const maybeHandler = (event: MouseEvent) => {
      if (domNode.current && !domNode.current.contains(event.target as Node)) {
        handler();
      }
    };

    document.addEventListener("mousedown", maybeHandler);

    return () => {
      document.removeEventListener("mousedown", maybeHandler);
    };
  }, [handler]);

  return domNode;
};

interface DropdownButtonProps {
  title?: string;
  options?: string[];
}

// Dropdown component
const DropdownButton: React.FC<DropdownButtonProps> = ({ title, options }) => {
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  const domNode = useClickOutside(() => {
    setDropdownOpen(false);
  });

  return (
    <>
      <div ref={domNode} className="border border-gray-200 p-2 rounded-[5px]">
        <div className=" text-center">
          <div className="relative inline-block  text-left">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`bg-primary flex items-center rounded-[5px] text-[12px] font-medium text-theme`}
            >
              {title}
              <span className="pl-4">
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="fill-current"
                >
                  <path d="M10 14.25C9.8125 14.25 9.65625 14.1875 9.5 14.0625L2.3125 7C2.03125 6.71875 2.03125 6.28125 2.3125 6C2.59375 5.71875 3.03125 5.71875 3.3125 6L10 12.5312L16.6875 5.9375C16.9688 5.65625 17.4063 5.65625 17.6875 5.9375C17.9687 6.21875 17.9687 6.65625 17.6875 6.9375L10.5 14C10.3437 14.1563 10.1875 14.25 10 14.25Z" />
                </svg>
              </span>
            </button>
            <div
              className={`shadow-1  absolute left-0 z-40 mt-2 w-max rounded-md bg-white  py-[10px] transition-all ${
                dropdownOpen
                  ? "top-full opacity-100 visible"
                  : "top-[110%] invisible opacity-0"
              }`}
            >
              {options?.map((option, index) => (
                <DropdownItem key={index} label={option} href="/#" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// DropdownItem component
interface DropdownItemProps {
  label: string;
  href: string;
}

const DropdownItem: React.FC<DropdownItemProps> = ({ label, href }) => {
  return (
    <a
      href={href}
      className="text-body-color  hover:bg-[#F5F7FD]  hover:text-primary block px-5 py-2 text-base"
    >
      {label}
    </a>
  );
};

export default DropdownButton;
