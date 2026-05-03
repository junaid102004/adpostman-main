import React, { useState, useEffect } from "react";
import AxiosHelper from "@/helper/AxiosHelper";

interface PolicyListProps {
  id?: number;
  label?: string;
  content?: string; // Add content to the policy
}

interface PolicyListComponentProps {
  policyLabels?: PolicyListProps[];
}

const PolicyList: React.FC<PolicyListComponentProps> = ({
  policyLabels = [],
}) => {
  const [sortedLabels, setSortedLabels] = useState<PolicyListProps[]>(policyLabels);
  const [activeContent, setActiveContent] = useState<PolicyListProps | null>(null);
  const [activeTab, setActiveTab] = useState<number | null>(null); // Track the selected tab
  const [isLoading, setIsLoading] = useState(false); // Loading state
  const [error, setError] = useState<string | null>(null); // Error state

  // This function will handle the sorting of main content when a label is clicked
  const handleLabelClick = (index: number) => {
    console.log("sortedLabels",sortedLabels[index]);
    const selectedLabel = sortedLabels[index];
    setActiveContent(selectedLabel); // Set the clicked label's content to be active
    setActiveTab(index); // Set the clicked label as the active tab
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true); // Start loading
      setError(null); // Reset any previous errors
  
      try {
        // Simulate an asynchronous operation if `policyLabels` comes from an external source
        const fetchedLabels = policyLabels; // Replace with actual async fetch if needed
  
        // Update state with the sorted labels
        setSortedLabels(fetchedLabels);
  
        // Set the first label as active if there are any labels
        if (fetchedLabels.length > 0) {
          setActiveTab(0);
          setActiveContent(fetchedLabels[0]);
        }
      } catch (err) {
        // Handle errors gracefully
        setError("Failed to load policy labels. Please try again.");
      } finally {
        setIsLoading(false); // Stop loading
      }
    };
  
    fetchData();
  }, [policyLabels]); // Dependency on policyLabels to ensure it updates when the data changes
  
  return (
    <>
    {isLoading && <div className="text-center">Loading...</div>}
    {!isLoading && error && (
      <div className="text-center text-red-500">
        {error}
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-theme-orange text-white rounded"
        >
          Retry
        </button>
      </div>
    )}
    <div className="flex flex-col sm:grid sm:grid-cols-4 justify-between items-start px-4 xl:px-0">
      <div className="sm:col-span-1 sm:max-h-[1000px] w-[calc(100vw-40px)] sm:w-auto overflow-auto pb-2 sm:pb-0 sm:pr-1 flex flex-row sm:flex-col gap-x-3 sm:gap-x-0 sm:gap-y-[12px]">
        {sortedLabels.map((label, index) => (
          <div
            key={index}
            className={`min-w-[150px] sm:w-auto sm:mb-4 hover:cursor-pointer border-theme-orange ${
              index === activeTab ? "border-b-2" : "" // Highlight the active tab with a border
            }`}
            onClick={() => handleLabelClick(index)} // Handle the click to show that label's content at the top
          >
            <h4
              className={`text-theme font-medium text-[13px] sm:text-sm md:text-[16px] lg:text-[18px] leading-tight pb-2.5 hover:text-theme-orange ${
                index === activeTab ? "text-theme-orange" : "text-theme" // Change the text color of the active tab to #FF8267
              }`}
            >
              {label.label}
            </h4>
          </div>
        ))}
      </div>

      <div className="col-span-3 text-start flex flex-col justify-start sm:pl-5 md:pl-10 xl:pl-[75px] mt-7 sm:-mt-2.5">
        {/* Render only the active content */}
        {activeContent && (
          <div className="mb-8">
            <h5 className="font-bold leading-tight text-[18px] md:text-[20px] lg:text-[25px] xl:text-[30px] text-theme">
              {activeContent.label || "Default Title"} {/* Show active label dynamically */}
            </h5>
            <div className="mt-4 flex flex-col gap-y-2.5">
              {activeContent.content && (
                <div
                  className="text-sm sm:text-base md:text-lg lg:text-[20px] text-sub-theme leading-tight"
                  dangerouslySetInnerHTML={{ __html: activeContent.content }} // Display content dynamically
                />
              )}
            </div>
          </div>
        )}

        {/* Render the rest of the content for inactive tabs */}
        {sortedLabels.map((label, index) => {
          if (label !== activeContent) {
            return (
              <div key={index} className="mb-7">
                <h5 className="font-bold leading-tight text-[18px] md:text-[20px] lg:text-[25px] xl:text-[21.69px] text-[#525252]">
                  {label.label || "Default Title"}
                </h5>
                <div className="mt-4 flex flex-col gap-y-2.5">
                  {label.content && (
                    <div
                      className="text-sm sm:text-base md:text-lg lg:text-[20px] text-sub-theme leading-tight"
                      dangerouslySetInnerHTML={{ __html: label.content }}
                    />
                  )}
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>

    </>
  );
};

export default PolicyList;
