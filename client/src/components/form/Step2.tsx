import type React from "react";
import { useEffect, useState, useCallback } from "react";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import { MaterialSymbolsInfoOutline } from "@/icons/MaterialSymbolsCalendarToday";
import LocationList from "./LocationList";
import AxiosHelper from "@/helper/AxiosHelper";
import type { Category } from "@/interfaces/common.interface";
import { toast } from "react-toastify";
import { useAppSelector } from "@/lib/hooks";

interface Step2Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step2: React.FC<Step2Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const { ad } = useAppSelector((store: { advertise: { ad: any } }) => store.advertise);
  const { business } = useAppSelector((store) => store?.business);
  const [inputValue, setInputValue] = useState<string>("");

  const [countries, setCountries] = useState<Category[]>([]);
  const [states, setStates] = useState<Category[]>([]);
  const [cities, setCities] = useState<Category[]>([]);

  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const [selectedCountryName, setSelectedCountryName] = useState<string>("");
  const [selectedState, setSelectedState] = useState<number | null>(null);
  const [selectedCity, setSelectedCity] = useState<number | null>(null);

  const [loadingCountry, setLoadingCountry] = useState<boolean>(true);
  const [loadingStates, setLoadingStates] = useState<boolean>(false);
  const [loadingCities, setLoadingCities] = useState<boolean>(false);

  const selectedData = headingType === 1 ? ad : business;


  // Fetch Countries on Mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingCountry(true);
        const { data } = await AxiosHelper.getData(`country-list`);
        setCountries(data?.data);
      } catch (error) {
        console.error("Error fetching countries:", error);
        toast.error("Failed to fetch countries");
      } finally {
        setLoadingCountry(false);
      }
    };

    fetchData();
  }, []);

  const handleCountrySelect = useCallback(async (parentId: number) => {
    try {
      setSelectedCountry(parentId);
      setSelectedState(null);
      setSelectedCity(null);
      setLoadingStates(true);
      const { data } = await AxiosHelper.getData(`state-list/${parentId}`);
      setStates(data?.data);
      setCities([]);
    } catch (error) {
      console.error("Error fetching states:", error);
      toast.error("Failed to fetch states");
    } finally {
      setLoadingStates(false);
    }
  }, []);

  const handleStateSelect = useCallback(async (parentId: number) => {
    try {
      setSelectedState(parentId);
      setSelectedCity(null);
      setLoadingCities(true);
      const { data } = await AxiosHelper.getData(`city-list/${parentId}`);
      setCities(data?.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
      toast.error("Failed to fetch cities");
    } finally {
      setLoadingCities(false);
    }
  }, []);

  const handleCitySelect = useCallback((categoryId: number) => {
    setSelectedCity(categoryId);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSave = useCallback(async () => {
    if (
      selectedCountry !== null &&
      selectedState !== null &&
      selectedCity !== null
    ) {
      try {
        const payload = {
          country_id: selectedCountry,
          state_id: selectedState,
          city_id: selectedCity,
          // add_ad_id: selectedData?.id,
        };

        const url =
          headingType === 1
            ? `createAdspreview/2/${selectedData?._id}`
            : `createBusinessPreview/2/${selectedData?._id}`;
        const { data } = await AxiosHelper.postData(url, payload);
        if (data && data.status) {
          toast.success(data.message);
          if (onApiResponse) {
            onApiResponse(true, data.message);
          }
        } else {
          toast.error(data.message || data.error);
          if (onApiResponse) {
            onApiResponse(false, data.message || "Failed to save location");
          }
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        toast.error("An error occurred while saving the location");
        if (onApiResponse) {
          onApiResponse(false, "An error occurred while saving the location");
        }
      }
    } else if (
      (selectedData?.country_id && selectedData?.country_id > 0) ||
      (selectedData?.state_id && selectedData?.state_id > 0) ||
      (selectedData?.city_id && selectedData?.city_id > 0)
    ) {
      if (onApiResponse) {
        onApiResponse(true, "done");
      }
    } else {
      toast.error("Please Select all three(Country, State and City)");
      if (onApiResponse) {
        onApiResponse(
          false,
          "Please Select all three(Country, State and City)"
        );
      }
    }
  }, [
    selectedCountry,
    selectedState,
    selectedCity,
    headingType,
    ad?._id,
    onApiResponse,
    selectedData,
  ]);

  useEffect(() => {
    if (triggerApiCall) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall, handleSave]);

  useEffect(() => {
    if (selectedData?.country_id) {
      handleCountrySelect(selectedData.country_id);
      setSelectedCountry(selectedData.country_id);
    }
    if (selectedData?.state_id) {
      handleStateSelect(selectedData.state_id);
      setSelectedState(selectedData.state_id);
    }
    if (selectedData?.city_id) {
      setSelectedCity(selectedData.city_id);
    }
  }, [selectedData, handleCountrySelect, handleStateSelect]);

  return (
    <div className="mb-12 px-6 border rounded-[12px]  shadow-allside p-4 bg-white">
      <div className="flex flex-row gap-4  md:mt-5  md:mb-8 mb-5 mt-3  justify-start items-center">
        <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
          <span className="text-theme text-[16px] font-medium">2</span>
        </div>
        <h3 className="text-center text-[18px] font-figtree font-extrabold  text-theme">
          {headingType == 2 ? "Business" : "Ad"} Location *
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>
      <div className="mt-4 flex justify-center">
        <div className="flex flex-col justify-start w-full">
          <div className="relative border  bg-white font-figtree mx-auto text-[18px] rounded-lg w-[80%]">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              className="w-full py-4 px-4 pr-10 p-5  bg-white font-normal text-[18px] text-sub-theme rounded-lg outline-none"
              placeholder="Search Your Location Here"
            />
            <span className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <RivetIconsMagnifyingGlass />
            </span>
          </div>
        </div>
      </div>

      <div className=" mt-12 flex flex-row gap-2 mb-6 justify-start items-center">
        <h3 className="text-center text-[19px] font-lexend font-semibold  text-theme">
          Select your Location Step by Step
        </h3>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {countries?.length > 0 && (
          <div className="col-span-1">
            <LocationList
              heading="Country"
              locations={countries}
              onLocationSelect={handleCountrySelect}
              activeLocationId={selectedCountry}
              setSelectedCountryName={setSelectedCountryName}
              loading={loadingCountry}
              arrowShow={true}
            />
          </div>
        )}
        {states.length > 0 && (
          <div className="col-span-1">
            <LocationList
              heading="State"
              locations={states}
              onLocationSelect={handleStateSelect}
              activeLocationId={selectedState}
              loading={loadingStates}
              arrowShow={true}
            />
          </div>
        )}
        {cities.length > 0 && (
          <div className="col-span-1">
            <LocationList
              heading="City"
              locations={cities}
              onLocationSelect={handleCitySelect}
              activeLocationId={selectedCity}
              loading={loadingCities}
              arrowShow={false}
            />
          </div>
        )}
      </div>
      <div className="mt-14 mb-7 flex flex-col md:flex-row xxs:gap-4 xxs:justify-center md:justify-between items-center">
        <div className="flex justify-center">
          <img className="w-[40px] h-[35px] " src="/images/new_image.png.svg" />

          <h5 className="text-theme flex justify-center items-center pl-4  text-[14px]  md:text-[18px] ">
            You have successfully selected your ad location
            <span className="text-theme-orange  font-lexend font-semibold pl-2">{`"${selectedCountryName || selectedData?.countries?.name}"`}</span>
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

export default Step2;
