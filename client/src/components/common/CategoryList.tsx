import type React from "react";
import { useState, useEffect } from "react";
import { MaterialSymbolsArrowDown } from "@/icons/MaterialSymbolsArrowDown";
import { MaterialSymbolsArrowForwardIosRounded } from "@/icons/MaterialSymbolsArrowForwardIosRounded";
import { FaFilter } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import AxiosHelper from "@/helper/AxiosHelper";
import useFetchApiData from "@/hooks/useFetchApiData";

interface Location {
  id: string;
  name: string;
}

interface Category {
  id: string;
  name: string;
  children?: Category[];
}

interface CategoryListProps {
  headingCatgories: string;
  headingLocation: string;
  setCountryCheckFilter?: any;
  setStateCheckFilter?: any;
  setCityCheckFilter?: any;
  setCategoryCheckFilter?:any
}

const CategoryList: React.FC<CategoryListProps> = ({
  headingCatgories,
  headingLocation,
  setCountryCheckFilter,
  setStateCheckFilter,
  setCityCheckFilter,
  setCategoryCheckFilter
}) => {
  const {
    data: categories,
    loading: categoryLoading,
    error: categoryError,
  } = useFetchApiData<any>({
    url: `catgoryTree`,
  });
  const [expanded, setExpanded] = useState<string | null>(null);
  const [expandedSub, setExpandedSub] = useState<{
    [key: string]: string | null;
  }>({});
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});
  const [allChecked, setAllChecked] = useState(false);

  // States for Locations
  const [countries, setCountries] = useState<Location[]>([]);
  const [states, setStates] = useState<Location[]>([]);
  const [cities, setCities] = useState<Location[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [expandedLocation, setExpandedLocation] = useState<string | null>(null);
  const [expandedSubLocation, setExpandedSubLocation] = useState<{
    [key: string]: string | null;
  }>({});
  const [checkedLocation, setCheckedLocation] = useState<{
    [key: string]: boolean;
  }>({});
  const [allLocationsChecked, setAllLocationsChecked] = useState(false);

  const [categoryCheck, setCategoryCheck] = useState<string[]>([]);
  const [countryCheck, setCountryCheck] = useState<any>([]);
  const [stateCheck, setStateCheck] = useState<any>([]);
  const [cityCheck, setCityCheck] = useState<any>([]);

  // Mobile filter states
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"categories" | "locations">(
    "categories"
  );

  // Loading and error states
  const [loading, setLoading] = useState({
    countries: false,
    states: false,
    cities: false,
  });
  const [error, setError] = useState<any>({
    countries: null,
    states: null,
    cities: null,
  });

  // Fetch countries on component mount
  useEffect(() => {
    fetchCountries();
  }, []);

  // Fetch states when a country is selected
  useEffect(() => {
    if (selectedCountry) {
      fetchStates(selectedCountry);
    }
  }, [selectedCountry]);

  // Fetch cities when a state is selected
  useEffect(() => {
    if (selectedState) {
      fetchCities(selectedState);
    }
  }, [selectedState]);

  // Update allChecked state when individual checkboxes change
  useEffect(() => {
    setAllChecked(
      Object.values(checked).every(Boolean) && Object.keys(checked).length > 0
    );
  }, [checked]);

  // Update allLocationsChecked state when individual location checkboxes change
  useEffect(() => {
    setAllLocationsChecked(
      Object.values(checkedLocation).every(Boolean) &&
        Object.keys(checkedLocation).length > 0
    );
  }, [checkedLocation]);

  const fetchCountries = async () => {
    setLoading((prev) => ({ ...prev, countries: true }));
    try {
      const response = await AxiosHelper.getData("country-list");
      if (response?.data?.status) {
        setCountries(response.data.data);
      } else {
        throw new Error(response?.data?.message || "Failed to fetch countries");
      }
    } catch (err) {
      setError((prev:any) => ({ ...prev, countries: "Failed to load countries." }));
    } finally {
      setLoading((prev) => ({ ...prev, countries: false }));
    }
  };

  const fetchStates = async (countryId: string) => {
    setLoading((prev) => ({ ...prev, states: true }));
    try {
      const response = await AxiosHelper.getData(`state-list/${countryId}`);
      if (response?.data?.status) {
        setStates(response.data.data);
      } else {
        throw new Error(response?.data?.message || "Failed to fetch states");
      }
    } catch (err) {
      setError((prev:any) => ({ ...prev, states: "Failed to load states." }));
    } finally {
      setLoading((prev) => ({ ...prev, states: false }));
    }
  };

  const fetchCities = async (stateId: string) => {
    setLoading((prev) => ({ ...prev, cities: true }));
    try {
      const response = await AxiosHelper.getData(`city-list/${stateId}`);
      if (response?.data?.status) {
        setCities(response.data.data);
      } else {
        throw new Error(response?.data?.message || "Failed to fetch cities");
      }
    } catch (err) {
      setError((prev:any) => ({ ...prev, cities: "Failed to load cities." }));
    } finally {
      setLoading((prev) => ({ ...prev, cities: false }));
    }
  };

  // Toggle Functions
  const toggleExpansion = (id: string) => {
    setExpanded(expanded === id ? null : id);
  };

  const toggleSubExpansion = (parentId: string, childId: string) => {
    setExpandedSub((prev) => ({
      ...prev,
      [parentId]: prev[parentId] === childId ? null : childId,
    }));
  };

  const toggleLocationExpansion = (id: string) => {
    setExpandedLocation(expandedLocation === id ? null : id);
    setSelectedCountry(id);
  };

  const toggleSubLocationExpansion = (parentId: string, childId: string) => {
    setExpandedSubLocation((prev) => ({
      ...prev,
      [parentId]: prev[parentId] === childId ? null : childId,
    }));
    setSelectedState(childId);
  };

  // Checkbox Handlers
  const handleCheckboxChange = (id: string) => {
    setChecked((prev:any) => ({ ...prev, [id]: !prev[id] }));
    setCategoryCheckFilter((prev: string[] = []) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLocationCheckboxChange = (id: string, type:any) => {
    setCheckedLocation((prev) => ({ ...prev, [id]: !prev[id] }));

    if (type === "country") {
      setCountryCheck((prev:any) =>
        prev.includes(id) ? prev.filter((item:any) => item !== id) : [...prev, id]
      );
    } else if (type === "state") {
      setStateCheck((prev:any) =>
        prev.includes(id) ? prev.filter((item:any) => item !== id) : [...prev, id]
      );
    } else if (type === "city") {
      setCityCheck((prev:any) =>
        prev.includes(id) ? prev.filter((item:any) => item !== id) : [...prev, id]
      );
    }

    setCountryCheckFilter(countryCheck);
    setStateCheckFilter(stateCheck);
    setCityCheckFilter(cityCheck);
  };

  const handleSelectAll = () => {
    const newState = !allChecked;
    console.log("setAllChecked",newState)
    setAllChecked(newState);
    const newChecked: { [key: string]: boolean } = {};
    categories.forEach((category:any) => {
      newChecked[category.id] = newState;
      category.children?.forEach((subCategory:any) => {
        newChecked[subCategory.id] = newState;
        subCategory.children?.forEach((subSubCategory:any) => {
          newChecked[subSubCategory.id] = newState;
        });
      });
    });
    setChecked(newChecked);
  };

  const handleSelectAllLocations = () => {
    const newState = !allLocationsChecked;
    setAllLocationsChecked(newState);
    const newChecked: { [key: string]: boolean } = {};
    countries.forEach((country) => {
      newChecked[country.id] = newState;
    });
    states.forEach((state) => {
      newChecked[state.id] = newState;
    });
    cities.forEach((city) => {
      newChecked[city.id] = newState;
    });
    setCheckedLocation(newChecked);
  };

  const renderCategoryList = () => (
    <div
      id="categories-list"
      className="text-theme text-base font-figtree font-semibold"
    >
      <div className="mb-5">
        <label className="flex items-center space-x-4">
          <input
            type="checkbox"
            className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
            checked={allChecked}
            onChange={handleSelectAll}
            aria-label="Select all categories"
          />
          <span className={allChecked ? "text-theme-orange" : "text-theme"}>
            All
          </span>
        </label>
      </div>
      {categories?.map((category:any) => (
        <div key={category.id} className="mb-5">
          <div className="flex justify-between items-center">
            <label className="flex items-center space-x-4">
              <input
                type="checkbox"
                className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                checked={checked[category.id] || false}
                onChange={() => handleCheckboxChange(category.id)}
                aria-label={category.name}
              />
              <span className={checked[category.id] ? "text-theme-orange" : ""}>
                {category.name}
              </span>
            </label>
            {category.children && category.children.length > 0 && (
              <button
                onClick={() => toggleExpansion(category.id)}
                className={`transition-transform duration-200 ${
                  expanded === category.id
                    ? "rotate-180 text-theme-orange"
                    : "rotate-[-90deg] text-gray-500"
                }`}
                aria-expanded={expanded === category.id}
              >
                <MaterialSymbolsArrowDown className="p-[1px]" />
              </button>
            )}
          </div>
          {expanded === category.id && category.children && (
            <ul className="pl-6 mt-4 space-y-4">
              {category.children.map((subCategory:any) => (
                <li key={subCategory.id} className="mb-2">
                  <div className="flex justify-between items-center">
                    <label className="flex items-center space-x-4">
                      <input
                        type="checkbox"
                        className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                        checked={checked[subCategory.id] || false}
                        onChange={() => handleCheckboxChange(subCategory.id)}
                        aria-label={subCategory.name}
                      />
                      <span
                        className={
                          checked[subCategory.id] ? "text-theme-orange" : ""
                        }
                      >
                        {subCategory.name}
                      </span>
                    </label>
                    {subCategory.children &&
                      subCategory.children.length > 0 && (
                        <button
                          onClick={() =>
                            toggleSubExpansion(category.id, subCategory.id)
                          }
                          className={`transition-transform duration-200 ${
                            expandedSub[category.id] === subCategory.id
                              ? "rotate-[-90deg] text-theme-orange"
                              : "text-gray-500"
                          }`}
                          aria-expanded={
                            expandedSub[category.id] === subCategory.id
                          }
                        >
                          <MaterialSymbolsArrowForwardIosRounded />
                        </button>
                      )}
                  </div>
                  {expandedSub[category.id] === subCategory.id &&
                    subCategory.children && (
                      <ul className="pl-6 mt-4 space-y-4">
                        {subCategory.children.map((subSubCategory:any) => (
                          <li key={subSubCategory.id} className="mb-2">
                            <label className="flex items-center space-x-4">
                              <input
                                type="checkbox"
                                className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                                checked={checked[subSubCategory.id] || false}
                                onChange={() =>
                                  handleCheckboxChange(subSubCategory.id)
                                }
                                aria-label={subSubCategory.name}
                              />
                              <span
                                className={
                                  checked[subSubCategory.id]
                                    ? "text-theme-orange"
                                    : ""
                                }
                              >
                                {subSubCategory.name}
                              </span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    )}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );

  const renderLocationList = () => (
    <div
      id="locations-list"
      className="text-theme text-base font-figtree font-semibold"
    >
      <div className="mb-5">
        <label className="flex items-center space-x-4">
          <input
            type="checkbox"
            className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
            checked={allLocationsChecked}
            onChange={handleSelectAllLocations}
            aria-label="Select all locations"
          />
          <span
            className={allLocationsChecked ? "text-theme-orange" : "text-theme"}
          >
            All
          </span>
        </label>
      </div>
      {countries.map((country) => (
        <div key={country.id} className="mb-5">
          <div className="flex justify-between items-center">
            <label className="flex items-center space-x-4">
              <input
                type="checkbox"
                className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                checked={checkedLocation[country.id] || false}
                onChange={() => {
                  handleLocationCheckboxChange(country.id, "country");
                }}
                aria-label={country.name}
              />
              <span
                className={
                  checkedLocation[country.id] ? "text-theme-orange" : ""
                }
              >
                {country.name}
              </span>
            </label>
            <button
              onClick={() => toggleLocationExpansion(country.id)}
              className={`transition-transform duration-200 ${
                expandedLocation === country.id
                  ? "rotate-180 text-theme-orange"
                  : "text-gray-500"
              }`}
              aria-expanded={expandedLocation === country.id}
            >
              <MaterialSymbolsArrowDown className="p-[1px]" />
            </button>
          </div>
          {expandedLocation === country.id && (
            <ul className="pl-6 mt-4 space-y-4">
              {states.map((state) => (
                <li key={state.id} className="mb-2">
                  <div className="flex justify-between items-center">
                    <label className="flex items-center space-x-4">
                      <input
                        type="checkbox"
                        className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                        checked={checkedLocation[state.id] || false}
                        onChange={() =>
                          handleLocationCheckboxChange(state.id, "state")
                        }
                        aria-label={state.name}
                      />
                      <span
                        className={
                          checkedLocation[state.id] ? "text-theme-orange" : ""
                        }
                      >
                        {state.name}
                      </span>
                    </label>
                    <button
                      onClick={() =>
                        toggleSubLocationExpansion(country.id, state.id)
                      }
                      className={`transition-transform duration-200 ${
                        expandedSubLocation[country.id] === state.id
                          ? "rotate-[-90deg] text-theme-orange"
                          : "text-gray-500"
                      }`}
                      aria-expanded={
                        expandedSubLocation[country.id] === state.id
                      }
                    >
                      <MaterialSymbolsArrowForwardIosRounded />
                    </button>
                  </div>
                  {expandedSubLocation[country.id] === state.id && (
                    <ul className="pl-6 mt-4 space-y-4">
                      {cities.map((city) => (
                        <li key={city.id} className="mb-2">
                          <label className="flex items-center space-x-4">
                            <input
                              type="checkbox"
                              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-theme-orange"
                              checked={checkedLocation[city.id] || false}
                              onChange={() =>
                                handleLocationCheckboxChange(city.id, "city")
                              }
                              aria-label={city.name}
                            />
                            <span
                              className={
                                checkedLocation[city.id]
                                  ? "text-theme-orange"
                                  : ""
                              }
                            >
                              {city.name}
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Mobile filter button */}
      <div className="md:hidden fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center justify-between tracking-wider gap-2 bg-theme-orange text-white py-2 px-4 rounded-full shadow-lg"
          aria-label="Open filters"
        >
          <FaFilter className="w-5 h-5" />
          Filter
        </button>
      </div>

      {/* Mobile filter panel */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ease-in-out transform md:hidden ${
          isMobileFilterOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-white rounded-t-3xl shadow-allside max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-2xl font-semibold text-theme-blue px-2">
              Filters
            </h2>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="text-theme font-bold"
              aria-label="Close filters"
            >
              <RxCross2 className="w-7 h-7" />
            </button>
          </div>
          <div className="flex border-b font-medium text-[17px]">
            <button
              className={`flex-1 py-2 px-4 text-center ${
                activeTab === "categories"
                  ? "text-theme-orange border-b-2 border-theme-orange"
                  : "text-theme"
              }`}
              onClick={() => setActiveTab("categories")}
            >
              {headingCatgories}
            </button>
            <button
              className={`flex-1 py-2 px-4 text-center ${
                activeTab === "locations"
                  ? "text-theme-orange border-b-2 border-theme-orange"
                  : "text-theme"
              }`}
              onClick={() => setActiveTab("locations")}
            >
              {headingLocation}
            </button>
          </div>
          <div className="overflow-y-auto flex-grow">
            <div
              className={`p-4 ${
                activeTab === "categories" ? "block" : "hidden"
              }`}
            >
              <h3 className="text-xl text-theme-blue font-semibold mb-4">
                {headingCatgories}
              </h3>
              <div className="px-3">{renderCategoryList()}</div>
            </div>
            <div
              className={`p-4 ${
                activeTab === "locations" ? "block" : "hidden"
              }`}
            >
              <h3 className="text-xl text-theme-blue font-semibold mb-4">
                {headingLocation}
              </h3>
              <div className="px-3">{renderLocationList()}</div>
            </div>
          </div>
          <div className="p-4 border-t">
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full bg-theme-orange text-white py-2 px-4 rounded-md font-semibold"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Desktop view */}
      <div className="hidden md:block">
        <div className="relative flex flex-col gap-y-10 pr-3">
          <div className="py-5 pl-6 pr-[10px] shadow-allside rounded-lg">
            <div className="max-h-[600px] overflow-y-auto pr-[22px]">
              <h4 className="text-theme font-bold text-[24px] mb-6">
                {headingCatgories}
              </h4>
              {renderCategoryList()}
            </div>
          </div>
          <div className="py-5 pl-6 pr-[10px] shadow-allside rounded-lg">
            <div className="max-h-[600px] overflow-y-auto pr-[22px]">
              <h4 className="text-theme font-bold text-[24px] mb-6">
                {headingLocation}
              </h4>
              {renderLocationList()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryList;
