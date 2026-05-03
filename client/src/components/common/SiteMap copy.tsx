import React from "react";

// Define the MenuItem type
interface MenuItem {
  label: string;
  children?: MenuItem[];
}

interface SitemapProps {
  items: MenuItem[];
}

const SiteMap: React.FC<SitemapProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-6 gap-4 justify-center items-start">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          {/* Top-level item */}
          <div className="flex items-center space-x-2">
            {index !== 0 && index !== 6 && (
              <div className="h-px w-8 bg-gray-300"></div>
            )}
            <div className="w-[110px] h-[30px] rounded bg-red-500 text-white text-[12px] font-semibold text-center items-center flex justify-center">
              {item.label}
            </div>
            {index !== items.length - 1 && index !== 5 && (
              <div className="h-px w-8 bg-gray-300"></div>
            )}
          </div>

          {/* Second-level children */}
          {item.children && (
            <div className="flex flex-col items-center mt-2">
              <div className="flex flex-col">
                {item.children.map((child, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="h-4 border-l-2 border-gray-300"></div>
                    <div className="px-4 py-2 rounded bg-blue-500 text-white text-sm font-semibold">
                      {child.label}
                    </div>

                    {/* Third-level children */}
                    {child.children && (
                      <div className="flex flex-col items-center mt-2">
                        <div className="flex flex-col items-center">
                          {child.children.map((grandchild, index) => (
                            <div
                              key={index}
                              className="flex flex-col items-center space-x-8"
                            >
                              <div className=" h-4 border-l-2 border-gray-300"></div>
                              <div className="px-4 py-2 rounded bg-green-500 text-white text-sm font-semibold">
                                {grandchild.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SiteMap;
