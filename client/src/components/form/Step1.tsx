import React, { useEffect, useState, useCallback } from "react";
import CategoryList from "@/components/form/CategoryList";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import { MaterialSymbolsInfoOutline } from "@/icons/MaterialSymbolsCalendarToday";
import AxiosHelper from "@/helper/AxiosHelper";
import type { Category } from "@/interfaces/common.interface";
import { toast } from "react-toastify";
import { useAppSelector } from "@/lib/hooks";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";

interface Step1Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step1: React.FC<Step1Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const { ad } = useAppSelector((store) => store.advertise);
  const { business } = useAppSelector((store) => store.business);
  const user = useSelector((state: RootState) => state.user.user);

  const [inputValue, setInputValue] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<any>([]);
  const [subSubCategories, setSubSubCategories] = useState<Category[]>([]);

  const [selectedMainCategory, setSelectedMainCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedSubSubCategory, setSelectedSubSubCategory] = useState<string | null>(null);
  const [selectedCategoryName, setSelectedCategory] = useState<string>("");
  const [loadingMain, setLoadingMain] = useState<boolean>(true);
  const [loadingSub, setLoadingSub] = useState<boolean>(false);
  const [loadingSubSub, setLoadingSubSub] = useState<boolean>(false);

  const selectedData:any = headingType === 1 ? ad : business;

  // Fetch Category Tree on Mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingMain(true);
        const { data } = await AxiosHelper.getData("catgoryTree");
        setCategories(data?.data || []);

        // Pre-select categories based on selectedData
        if (selectedData?.mainCategory) {
          handleMainCategorySelect(selectedData.mainCategory);
          setSelectedMainCategory(selectedData.mainCategory);

          if (selectedData.SubCategory) {
            const selectedCategory = data?.data.find((cat: any) => cat._id === selectedData.mainCategory);
            setSubCategories(selectedCategory?.children || []);
            handleSubCategorySelect(selectedData.SubCategory);
            setSelectedSubCategory(selectedData.SubCategory);

            if (selectedData.ChildCategory) {
              const selectedSubCategory = selectedCategory?.children.find((cat: any) => cat._id === selectedData.SubCategory);
              setSubSubCategories(selectedSubCategory?.children || []);
              setSelectedSubSubCategory(selectedData.ChildCategory);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching category tree:", error);
      } finally {
        setLoadingMain(false);
      }
    };

    fetchData();
  }, [selectedData]);

  const handleMainCategorySelect = useCallback(
    (categoryId: string) => {
      setSelectedMainCategory(categoryId);
      setSelectedSubCategory(null);
      setSelectedSubSubCategory(null);

      const selectedCategory:any = categories.find((cat:any) => cat._id === categoryId);
      setSubCategories(selectedCategory?.children || []);
      setSubSubCategories([]);
      setSelectedCategory(selectedCategory?.name || "");
    },
    [categories]
  );

  // Handle sub category selection
  const handleSubCategorySelect = useCallback(
    (categoryId: string) => {
      setSelectedSubCategory(categoryId);
      setSelectedSubSubCategory(null);

      const selectedCategory = subCategories.find((cat:any) => cat._id === categoryId);
      setSubSubCategories(selectedCategory?.children || []);
      setSelectedCategory(selectedCategory?.name || "");
    },
    [subCategories]
  );

  // Handle sub-sub category selection
  const handleSubSubCategorySelect = useCallback(
    (categoryId: string) => {
      setSelectedSubSubCategory(categoryId);
      const selectedCategory = subSubCategories.find((cat:any) => cat._id === categoryId);
      setSelectedCategory(selectedCategory?.name || "");
    },
    [subSubCategories]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    // TODO: Implement search functionality
  };

  // Handle saving the selected category
  const handleSave = useCallback(async () => {
    const categoryIdToSubmit: string | null =
      selectedSubSubCategory || selectedSubCategory || selectedMainCategory;

    if (categoryIdToSubmit) {
      try {
        const payload = {
          owner_id: user?._id,
          category_id: categoryIdToSubmit,
          mainCategory: selectedMainCategory,
          SubCategory: selectedSubCategory,
          ChildCategory: selectedSubSubCategory,
        };

        const url =
          headingType === 1
            ? `createAdspreview/1/${selectedData?._id || ""}`
            : `createBusinessPreview/1/${selectedData?._id || ""}`;

        const { data } = await AxiosHelper.postData(url, payload);
        if (data && data.status) {
          toast.success(data.message);
          onApiResponse?.(true, data.message);
        } else {
          toast.error(data.message || data.error);
          onApiResponse?.(false, "No category selected");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        toast.error("Error submitting form");
      }
    } else {
      const currentData = headingType === 1 ? ad : business;
      currentData?.category_id
        ? onApiResponse?.(true, "done")
        : toast.error("No category selected");
    }
  }, [
    selectedMainCategory,
    selectedSubCategory,
    selectedSubSubCategory,
    user,
    selectedData,
    headingType,
    onApiResponse,
    ad,
    business,
  ]);

  // Trigger external API call if provided
  useEffect(() => {
    if (triggerApiCall) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall, handleSave]);

  return (
    <div className="mb-12 px-6 border rounded-[12px] shadow-allside p-4 bg-white">
      <div className="flex flex-row gap-2 md:mt-5 md:mb-5 mb-5 mt-3 justify-start items-center">
        <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
          <span className="text-theme text-[16px] font-medium">1</span>
        </div>
        <h3 className="text-center text-[18px] font-lexend font-semibold text-theme">
          {headingType === 2 ? "Business" : "Ad"} Category *
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>
      <div className="mt-4 flex justify-center">
        <div className="relative border mt-5 bg-white font-figtree text-[18px] rounded-lg w-[80%]">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            className="w-full py-4 px-4 pr-10 p-5 bg-white font-normal text-[18px] text-sub-theme rounded-lg outline-none"
            placeholder="Search Your Category Here"
          />
          <span className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <RivetIconsMagnifyingGlass />
          </span>
        </div>
      </div>
      <div className="mt-10 flex flex-row gap-2 mb-6 justify-start items-center">
        <h3 className="text-center text-[19px] font-lexend font-semibold text-theme">
          Select your Category Step by Step
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div id="mainCategories" className="col-span-1">
          {categories.length > 0 && (
            <CategoryList
              heading="Main Categories"
              categories={categories}
              onCategorySelect={handleMainCategorySelect}
              activeCategoryId={selectedMainCategory || undefined}
              loading={loadingMain}
              setSelectedCategoryName={setSelectedCategory}
              arrowShow={true}
            />
          )}
        </div>
        {subCategories.length > 0 && (
          <div id="subCategories" className="col-span-1">
            <CategoryList
              heading="Sub Categories (1st)"
              categories={subCategories}
              onCategorySelect={handleSubCategorySelect}
              activeCategoryId={selectedSubCategory || undefined}
              loading={loadingSub}
              arrowShow={true}
            />
          </div>
        )}
        {subSubCategories.length > 0 && (
          <div id="subSubCategories" className="col-span-1">
            <CategoryList
              heading="Sub Categories (2nd)"
              categories={subSubCategories}
              onCategorySelect={handleSubSubCategorySelect}
              activeCategoryId={selectedSubSubCategory || undefined}
              loading={loadingSubSub}
              arrowShow={false}
            />
          </div>
        )}
      </div>
      <div className="mt-14 mb-10 flex flex-col md:flex-row xxs:gap-4 xxs:justify-center md:justify-between items-center">
        <div className="flex justify-center">
          <img
            className="w-[40px] h-[35px]"
            src="/images/new_image.png.svg"
            alt="New"
          />
          <h5 className="text-theme flex justify-center font-medium items-center pl-4 text-[14px] md:text-[18px]">
            You have successfully selected your ad Category
            <span className="text-theme-orange font-lexend font-semibold pl-2">
              {`"${selectedCategoryName}"`}
            </span>
          </h5>
        </div>
        <button
          type="button"
          className="bg-theme font-lexend font-medium text-[18px] text-white px-4 py-1 rounded-[4px]"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default Step1;