import { MaterialSymbolsArrowForwardIosRounded } from "@/icons/MaterialSymbolsArrowForwardIosRounded";
import { Category } from "@/interfaces/common.interface";
import React, { useState, useEffect, useRef } from "react";

interface CategoryListProps {
  locations?: Category[];
  heading: string;
  onLocationSelect?: (categoryId: number) => void;
  loading?: boolean;
  activeLocationId?: number | null;
  arrowShow: boolean;
  setSelectedCountryName?: (name: string) => void;
}

const LocationList: React.FC<CategoryListProps> = ({
  locations,
  heading,
  onLocationSelect,
  activeLocationId,
  loading,
  arrowShow,
  setSelectedCountryName,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    activeLocationId || null
  );

  // Ref to track the active category element
  const activeCategoryRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to the active category when the component mounts or `activeLocationId` changes
  useEffect(() => {
    if (activeCategoryRef.current) {
      activeCategoryRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center", // Scroll to the center of the viewport
      });
    }
  }, [activeLocationId, locations]);

  if (loading) {
    return <Skeleton />;
  }

  const handleCategorySelect = (categoryId: number) => {
    setSelectedCategoryId(categoryId); // Update the local state
    if (onLocationSelect) {
      onLocationSelect(categoryId); // Optional callback to the parent component
    }
  };

  return (
    <div className="shadow-allside rounded-[7PX] flex flex-col">
      <div className="mb-4 flex justify-center items-center bg-[#f2f4f8] p-8">
        <h4 className="text-sub-theme font-normal font-lexend text-[19px]">
          {heading}
        </h4>
      </div>

      <div
        id="categories-list"
        className="text-theme text-[18px] font-bold overflow-y-auto scrollbar-thin scrollbar-thumb-subtheme max-h-[400px] p-3"
      >
        {locations && locations.length > 0 ? (
          locations.map((location) => (
            <div
              key={location.id}
              className="mb-4"
              ref={activeLocationId === location.id ? activeCategoryRef : null} // Attach ref to the active category
            >
              <div className="flex items-center space-x-2">
                {/* SVG Icon */}
                <img
                  className="w-[22px] h-[17px] mr-3"
                  src="/images/group1.png.png"
                  alt="icon"
                />
                {/* Category Name */}
                <div
                  className={`flex-1 ${
                    selectedCategoryId === location.id
                      ? "text-theme-orange"
                      : "text-theme"
                  }`}
                >
                  <label
                    className="flex items-center text-[17px] font-medium font-lexend cursor-pointer"
                    onClick={() => {
                      handleCategorySelect(location.id);
                      if (setSelectedCountryName) {
                        setSelectedCountryName(location.name);
                      }
                    }}
                  >
                    {location.name}
                  </label>
                </div>

                {/* Arrow button (if needed) */}
                {arrowShow && (
                  <button
                    className={`${
                      selectedCategoryId === location.id ? "fill-[#f6f6f6]" : ""
                    } focus:outline-none`}
                  >
                    <MaterialSymbolsArrowForwardIosRounded
                      className={`${
                        selectedCategoryId === location.id
                          ? "fill-[#FF8267] stroke-[#FF8267]"
                          : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>No categories available</p>
        )}
      </div>
    </div>
  );
};

const Skeleton: React.FC = () => {
  return (
    <div className="shadow-allside rounded-lg flex flex-col animate-pulse">
      <div className="mb-4 flex justify-center items-center bg-[#f6f6f6] p-6">
        <div className="bg-gray-300 w-[200px] h-[24px] rounded-md"></div>
      </div>
      <div id="categories-list" className="overflow-y-auto max-h-[400px] p-6">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="mb-4">
            <div className="flex justify-between items-center">
              <div className="bg-gray-300 w-[150px] h-[20px] rounded-md"></div>
              <div className="bg-gray-300 w-[24px] h-[24px] rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationList;