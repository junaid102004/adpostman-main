import { MaterialSymbolsArrowDown } from "@/icons/MaterialSymbolsArrowDown";
import { MaterialSymbolsArrowForwardIosRounded } from "@/icons/MaterialSymbolsArrowForwardIosRounded";
import { Category } from "@/interfaces/common.interface";
import React, { useState } from "react";
interface CategoryListProps {
  categories?: Category[];
  heading: string;
  setSelectedCategoryName?:any
  onCategorySelect?: any;
  loading?: boolean;
  activeCategoryId?: any;
  arrowShow: boolean;
}

const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  heading,
  onCategorySelect,
  activeCategoryId,
  setSelectedCategoryName,
  loading,
  arrowShow,
}) => {
  // Local state to track active category
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(activeCategoryId || null);

  // Handle category selection
  const handleCategorySelect = (categoryId: number) => {
    setSelectedCategoryId(categoryId); // Update the local state
    if (onCategorySelect) {
      onCategorySelect(categoryId); // Optional callback to the parent component
    }
  };

  if (loading) {
    return <Skeleton />;
  }

  return (
    <div className="shadow-allside rounded-[7PX] flex flex-col">
      <div className="mb-4 flex justify-center items-center bg-[#f2f4f8] p-8">
        <h4 className="text-sub-theme font-normal font-lexend text-[19px] ">
          {heading}
        </h4>
      </div>

      <div
        id="categories-list"
        className="text-theme text-[18px] font-bold overflow-y-auto scrollbar-thin scrollbar-thumb-subtheme max-h-[400px] p-6"
      >
        {categories && categories.length > 0 ? (
          categories?.map((category) => (
            <div key={category.id} className="mb-4">
              {/* Category and Icon in a single line */}
              <div className="flex items-center space-x-2">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-theme"
                >
                  <path
                    d="M1.99455 16.1414C1.55347 16.1414 1.17601 15.9845 0.862178 15.6707C0.548344 15.3569 0.39116 14.9791 0.390625 14.5375V5.71594C0.390625 5.27486 0.547809 4.89741 0.862178 4.58357C1.17655 4.26974 1.554 4.11255 1.99455 4.11202H5.20239V2.5081C5.20239 2.06702 5.35958 1.68956 5.67394 1.37573C5.98831 1.06189 6.36577 0.904709 6.80631 0.904175H10.0142C10.4552 0.904175 10.833 1.06136 11.1473 1.37573C11.4617 1.6901 11.6186 2.06755 11.6181 2.5081V4.11202H14.8259C15.267 4.11202 15.6447 4.2692 15.9591 4.58357C16.2735 4.89794 16.4304 5.2754 16.4298 5.71594V14.5375C16.4298 14.9786 16.2729 15.3563 15.9591 15.6707C15.6453 15.9851 15.2675 16.142 14.8259 16.1414H1.99455ZM6.80631 4.11202H10.0142V2.5081H6.80631V4.11202ZM14.8259 11.3297H10.8161V12.9336H6.00435V11.3297H1.99455V14.5375H14.8259V11.3297ZM7.60827 11.3297H9.2122V9.72575H7.60827V11.3297ZM1.99455 9.72575H6.00435V8.12182H10.8161V9.72575H14.8259V5.71594H1.99455V9.72575Z"
                    fill="#3A4E5F"
                  />
                </svg>

                {/* Category Name */}
                <div
                  className={`flex-1 ${
                    selectedCategoryId === category.id ? "text-theme-orange" : "text-theme"
                  }`} // Apply orange color if category is active
                >
                  <label
                    className="flex items-center text-[17px] font-medium font-lexend cursor-pointer"
                    onClick={() =>{ handleCategorySelect(category.id);setSelectedCategoryName(category.name);}} // On click, set category as active
                  >
                    {category.name}
                  </label>
                </div>

                {/* Arrow button (if needed) */}
                {arrowShow && (
                  <button className={`${selectedCategoryId === category.id ? "fill-[#f6f6f6]": ""} focus:outline-none`}>
                    <MaterialSymbolsArrowForwardIosRounded className={` ${selectedCategoryId === category.id ? "fill-[#FF8267] stroke-[#FF8267]": ""}`} />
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

export default CategoryList;