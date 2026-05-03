import React from "react";
import { CustomArrowIcon, MdiArrowLeftThin,MdiArrowRightThin, } from "@/icons/MaterialSymbolsCalendarToday";
import useHover from "@/components/common/HoverEffect";

export const ArrowLeftButton = () => {
  const leftHover = useHover();
  return (
    <button
      className="border border-gray-300 hover:bg-theme hover:text-white border-solid px-2 sm:px-4 py-2 text-center font-bold font-figtree text-[18px] rounded-lg"
      onMouseEnter={leftHover.handleMouseEnter}
      onMouseLeave={leftHover.handleMouseLeave}
    >
      <MdiArrowLeftThin color={leftHover.isHovered ? "#FF8267" : "#000000"} />
    </button>
  );
};

export const ArrowRightButton = () => {
  const rightHover = useHover();
  return (
    <button
      className="border border-gray-300 hover:bg-theme hover:text-white border-solid px-2 sm:px-4 py-2 text-center font-bold font-figtree text-[18px] rounded-lg"
      onMouseEnter={rightHover.handleMouseEnter}
      onMouseLeave={rightHover.handleMouseLeave}
    >
      <CustomArrowIcon color={rightHover.isHovered ? "#FF8267" : "#000000"} />
    </button>
  );
};
