import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { FiAlertCircle, FiSearch, FiX, FiFilter, FiGrid, FiList } from "react-icons/fi";
import { debounce } from "lodash"; // If lodash is not available, use the custom debounce function
import useFetchApiData from "@/hooks/useFetchApiData";
import { toast } from "react-toastify";

// Custom debounce function if lodash is not available
const createDebounce = (func: any, wait: any) => {
  let timeout: ReturnType<typeof setTimeout>;
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

interface AdvertisementSelectionProps {
  user: any;
  currentPlan: any;
  setSelectedAd: (ad: any) => void;
  selectedAd: any;
  setShowModal: (show: boolean) => void;
  showModal: boolean;
  loading: boolean;
  handlePaymentInitiation: (schedules?: string[], totalPrice?: number) => void;
}

const AdvertisementSelection: React.FC<AdvertisementSelectionProps> = ({
  user,
  currentPlan,
  setSelectedAd,
  selectedAd,
  setShowModal,
  showModal,
  loading,
  handlePaymentInitiation
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [schedules, setSchedules] = useState<string[]>([]);
  const [newSchedule, setNewSchedule] = useState("");
  const observerRef = useRef(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Apply debounce to search input
  const debouncedSearch = useCallback(
    debounce || createDebounce((value: any) => {
      setDebouncedSearchTerm(value);
      setPage(1); // Reset to first page on new search
      setIsSearching(true);
    }, 500),
    []
  );

  // Handle search input change
  const handleSearchChange = (e: any) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  // Clear search
  const clearSearch = () => {
    setSearchTerm("");
    setDebouncedSearchTerm("");
    setIsSearching(false);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  // Fetch data from API
  interface Advertisement {
    _id: string;
    owner_id: { _id: string };
    title: string;
    image?: string[];
    advertisement_tag?: { id: string; name: string }[];
    category_id?: { name: string };
    city?: { name: string };
  }
  
  interface AdvertisementsResponse {
    record: Advertisement[];
  }
  
  const {
      data: advertisements,
      loading: loadingAdvertisements,
      error: errorAdvertisements,
      refetch
    } = useFetchApiData<AdvertisementsResponse>({
      url: `advertisement-datatable/${user?._id}`,
      params: {
        orderBy: "createdAt",
        query: searchTerm,
        pageNo: page,
        limit: 10,
      },
    });

  // Filter advertisements to show only those belonging to the current user
  const filteredAdvertisements = useMemo(() => {
    if (!advertisements?.record) return [];
    return advertisements.record.filter((ad: any) => ad.owner_id._id === user._id);
  }, [advertisements, user._id]);

  // Reset isSearching when data is loaded
  useEffect(() => {
    if (!loadingAdvertisements) {
      setIsSearching(false);
    }
  }, [loadingAdvertisements]);

  // Setup intersection observer for infinite scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingAdvertisements && !isSearching) {
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 0.5 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [hasMore, loadingAdvertisements, isSearching]);

  // Update hasMore based on filtered data
  useEffect(() => {
    if (advertisements) {
      const totalFiltered = filteredAdvertisements.length;
      const totalFetched = advertisements.record.length;
      setHasMore(totalFiltered >= page * 10 && totalFetched > 0);
    }
  }, [filteredAdvertisements, advertisements, page]);

  // Add new schedule with validation
  const handleAddSchedule = () => {
    const selectedDateTime = new Date(newSchedule);
    const now = new Date();
    
    if (selectedDateTime < now) {
      toast.error("Please select current or future date & time");
      return;
    }
    
    if (!newSchedule) {
      toast.error("Please select date and time");
      return;
    }

    setSchedules([...schedules, newSchedule]);
    setNewSchedule("");
  };

  // Remove schedule
  const removeSchedule = (index: number) => {
    setSchedules(schedules.filter((_, i) => i !== index));
  };

  // Calculate total price
  const totalPrice = useMemo(() => {
    return currentPlan?.type === 'bump up' 
      ? (currentPlan?.price || 0) * schedules.length
      : currentPlan?.price;
  }, [schedules.length, currentPlan]);

  // Handle payment with bump up logic
  const handleBumpUpPayment = () => {
    if (schedules.length === 0) {
      toast.error("Please add at least one schedule");
      return;
    }

    handlePaymentInitiation(schedules, totalPrice);
  };

  // Determine UI states
  const isNoSearchResults = !loadingAdvertisements && debouncedSearchTerm && filteredAdvertisements.length === 0;
  const isEmptyState = !loadingAdvertisements && !debouncedSearchTerm && filteredAdvertisements.length === 0;

  return (
    <>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <h2 className="text-2xl font-semibold text-theme">Select Advertisement</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors p-2 hover:bg-gray-100 rounded-full"
              >
                X
              </button>
            </div>

            {errorAdvertisements ? (
              <div className="flex flex-col items-center justify-center py-16 bg-red-50 rounded-xl border border-red-200">
                <FiAlertCircle size={48} className="text-red-500 mb-4" />
                <p className="text-lg font-semibold text-red-700">Something went wrong</p>
                <p className="text-sm text-red-600 mb-4">We couldn't load your advertisements</p>
                <button
                  onClick={() => {setSearchTerm(""); refetch()}}
                  className="px-4 py-2 bg-white border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Search and Filters Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                  <div className="relative w-full sm:w-auto flex-1 max-w-md">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <FiSearch size={18} />
                    </div>
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Search by title or tags..."
                      className="pl-10 pr-10 py-2.5 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-orange focus:border-transparent shadow-sm"
                    />
                    {searchTerm && (
                      <button
                        onClick={clearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <FiX size={18} />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="text-sm text-gray-500 flex items-center bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                      <span className="font-medium text-gray-700">{filteredAdvertisements.length}</span>
                      <span className="ml-1">advertisements found</span>
                    </div>
                  </div>
                </div>

                {/* Loading State */}
                {(loadingAdvertisements && page === 1) || isSearching ? (
                  <div className="flex flex-col items-center justify-center py-16 bg-gradient-to-br from-white to-gray-50 rounded-xl">
                    <div className="relative">
                      <div className="animate-spin rounded-full h-14 w-14 border-4 border-gray-200"></div>
                      <div className="absolute top-0 left-0 animate-spin rounded-full h-14 w-14 border-t-4 border-theme-orange" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
                          <div className="h-5 w-5 bg-theme-orange rounded-full animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-5 text-gray-600 font-medium animate-pulse">
                      {isSearching ? `Searching for "${searchTerm}"...` : "Loading your advertisements..."}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">This may take a moment</p>
                  </div>
                ) : isNoSearchResults ? (
                  <div className="flex flex-col items-center justify-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                    <div className="relative">
                      <FiSearch size={56} className="text-gray-400" />
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-theme-orange rounded-full animate-pulse"></div>
                    </div>
                    <p className="mt-5 text-xl font-semibold text-gray-700">No matching advertisements</p>
                    <p className="mt-2 text-sm text-gray-500 max-w-md text-center">
                      We couldn't find any advertisements matching "{searchTerm}"
                    </p>
                    <div className="mt-6 flex gap-3">
                      <button
                        onClick={clearSearch}
                        className="px-6 py-2 bg-white border border-theme-orange text-theme-orange rounded-lg hover:bg-orange-50 transition-colors"
                      >
                        Clear Search
                      </button>
                      <button
                        onClick={() => { /* Add create ad logic here */ }}
                        className="px-6 py-2 bg-theme-orange text-white rounded-lg hover:bg-theme-orange/90 transition-colors"
                      >
                        Create New Advertisement
                      </button>
                    </div>
                  </div>
                ) : isEmptyState ? (
                  <div className="flex flex-col items-center justify-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                    <div className="relative">
                      <FiAlertCircle size={56} className="text-gray-400 animate-bounce" />
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-theme-orange rounded-full animate-pulse"></div>
                    </div>
                    <p className="mt-5 text-xl font-semibold text-gray-700">No advertisements found</p>
                    <p className="mt-2 text-sm text-gray-500 max-w-md text-center">
                      Please create an advertisement first to promote your products or services
                    </p>
                    <button
                      onClick={() => { /* Add create ad logic here */ }}
                      className="mt-6 px-8 py-3 bg-white border-2 border-theme-orange text-theme-orange rounded-lg hover:bg-theme-orange hover:text-white transition-all duration-300 transform hover:scale-105"
                    >
                      <span className="flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Create New Advertisement
                      </span>
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Advertisement Grid/List */}
                    <div className={`overflow-auto max-h-[500px] p-2 -mr-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent `}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredAdvertisements.map((ad: any, index: any) => (
                          <div
                            key={ad?._id}
                            onClick={() => setSelectedAd(ad)}
                            className={`group cursor-pointer rounded-xl transition-all duration-300 transform hover:-translate-y-1 ${
                              selectedAd?._id === ad?._id
                                ? "bg-gradient-to-br from-orange-50 to-white ring-2 ring-theme-orange shadow-lg"
                                : "bg-white hover:shadow-xl border border-gray-100"
                            } `}
                            style={{ animationDelay: `${index * 50}ms` }}
                          >
                            <div className={`p-4`}>
                              <div className={`relative w-full flex items-start gap-4`}>
                                <div className={`relative w-24 h-24 rounded-lg overflow-hidden group-hover:shadow-md transition-shadow duration-300`}>
                                  <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse"></div>
                                  <img
                                    src={
                                      ad?.image?.[0] ||
                                      `https://via.placeholder.com/96/FF8267/FFFFFF?text=${ad?.title?.charAt(0)?.toUpperCase() || 'A'}`
                                    }
                                    alt={ad?.title || "Advertisement"}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300 relative z-10"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = `https://via.placeholder.com/96/FF8267/FFFFFF?text=${ad?.title?.charAt(0)?.toUpperCase() || "A"}`;
                                    }}
                                  />
                                  {selectedAd?._id === ad?._id && (
                                    <div className="absolute top-2 right-2 w-6 h-6 bg-theme-orange rounded-full flex items-center justify-center z-20 shadow-md">
                                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                      </svg>
                                    </div>
                                  )}
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between">
                                    <h3 className="font-semibold text-gray-900 truncate group-hover:text-theme-orange transition-colors duration-300">
                                      {ad?.title || "-"}
                                    </h3>
                                  </div>
                                  <div className="mt-2 flex flex-wrap gap-2">
                                    {ad?.advertisement_tag?.slice(0, 3).map((tag: any) => (
                                      <span
                                        key={tag.id}
                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-gray-50 to-gray-100 text-gray-600 border border-gray-200 group-hover:border-gray-300 transition-all duration-300"
                                      >
                                        {tag?.name}
                                      </span>
                                    ))}
                                    {ad?.advertisement_tag?.length > 3 && (
                                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                        +{ad.advertisement_tag.length - 3}
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                                    {ad?.category_id?.name && (
                                      <div className="flex items-center">
                                        <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                        </svg>
                                        {ad.category_id.name}
                                      </div>
                                    )}
                                    {ad?.city?.name && (
                                      <div className="flex items-center">
                                        <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        {ad.city.name}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Loading More Indicator */}
                      {loadingAdvertisements && page > 1 && (
                        <div className="flex justify-center items-center py-4">
                          <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-theme-orange"></div>
                          <span className="ml-3 text-gray-600">Loading more...</span>
                        </div>
                      )}

                      {/* Intersection Observer Target */}
                      {hasMore && !loadingAdvertisements && !isSearching && (
                        <div ref={observerRef} className="h-4"></div>
                      )}
                    </div>

                    {/* Selected Ad Indicator */}
                    {filteredAdvertisements.length > 0 && selectedAd && (
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-500">
                          <span className="font-medium text-theme-orange">{selectedAd.title}</span> selected for promotion
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            {filteredAdvertisements.findIndex((ad: any) => ad._id === selectedAd._id) + 1} of {filteredAdvertisements.length}
                          </span>
                          <button
                            className="p-1 rounded-full hover:bg-gray-100"
                            onClick={() => {
                              const currentIndex = filteredAdvertisements.findIndex((ad: any) => ad._id === selectedAd._id);
                              if (currentIndex > 0) {
                                setSelectedAd(filteredAdvertisements[currentIndex - 1]);
                              }
                            }}
                            disabled={filteredAdvertisements.findIndex((ad: any) => ad._id === selectedAd._id) === 0}
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            className="p-1 rounded-full hover:bg-gray-100"
                            onClick={() => {
                              const currentIndex = filteredAdvertisements.findIndex((ad: any) => ad._id === selectedAd._id);
                              if (currentIndex < filteredAdvertisements.length - 1) {
                                setSelectedAd(filteredAdvertisements[currentIndex + 1]);
                              }
                            }}
                            disabled={filteredAdvertisements.findIndex((ad: any) => ad._id === selectedAd._id) === filteredAdvertisements.length - 1}
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Bump Up Schedule Section */}
                    {currentPlan?.type === 'bump up' && selectedAd && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                          <div className="flex-1 w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Select Date & Time
                            </label>
                            <input
                              type="datetime-local"
                              min={new Date().toISOString().slice(0, 16)}
                              value={newSchedule}
                              onChange={(e) => setNewSchedule(e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-theme-orange"
                            />
                          </div>
                          <button
                            onClick={handleAddSchedule}
                            className="w-full sm:w-auto px-4 py-2 bg-theme-orange text-white rounded-lg hover:bg-theme-orange/90"
                          >
                            Add Schedule
                          </button>
                        </div>

                        {schedules.length > 0 && (
                          <div className="mt-4">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">
                              Scheduled Times ({schedules.length})
                            </h4>
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                              {schedules.map((schedule, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                                  <span className="text-sm">
                                    {new Date(schedule).toLocaleString()}
                                  </span>
                                  <button
                                    onClick={() => removeSchedule(index)}
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    <FiX size={16} />
                                  </button>
                                </div>
                              ))}
                            </div>
                            <div className="mt-4 text-right">
                              <p className="text-lg font-semibold">
                                Total: ₹{totalPrice} <span className="text-sm text-gray-500">({schedules.length} × ₹{currentPlan?.price})</span>
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Footer Buttons */}
            <div className="mt-6 flex justify-end border-t pt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 mr-3 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={currentPlan?.type === 'bump up' ? handleBumpUpPayment : () => handlePaymentInitiation()}
                disabled={!selectedAd || loading || (loadingAdvertisements && page === 1) || 
                  (currentPlan?.type === 'bump up' && schedules.length === 0)}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                  !selectedAd || loading || (loadingAdvertisements && page === 1) || 
                  (currentPlan?.type === 'bump up' && schedules.length === 0)
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-theme-orange text-white hover:bg-theme-orange/90"
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Processing...
                  </span>
                ) : (
                  currentPlan?.type === 'bump up' 
                    ? `Pay ₹${totalPrice} (${schedules.length} slots)`
                    : "Continue to Payment"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdvertisementSelection;