import React from "react";

interface searchBoxProps {
  placeholder?: string;
}

const SearchBox: React.FC<searchBoxProps> = ({
  placeholder = "Type Here...",
}) => {
  return (
    <div className="sm:mx-2 px-2.5 w-full relative  mt-[40px]">
      <div className="w-full rounded-tl-8 rounded-bl-8 overflow-hidden  ">
        <div className="w-full bg-[#f2f4f8] py-4 px-2 sm:px-5 rounded-br-xl  rounded-tr-xl xs:rounded-br-full xs:rounded-tr-full  flex flex-col items-center lg:flex-row space-x-4 space-y-4 lg:space-y-0 border border-[#B5BABE]">
          <div className=" flex sm:space-x-1 lg:space-x-5 items-center gap-2 cmd:gap-0 w-full flex-wrap cxs:flex-nowrap pr-5 cxs:pr-0">
            <div className="w-full flex items-center bg-white  py-[18px] pl-3 pr-1.5 rounded rounded-r-full cmd:rounded-r-[4px] shadow-sm border border-[#E1E1E1] flex-grow lg:flex-grow-0">
              <div className="mr-3">
                <img src={"/images/faqsearchicon.svg"} alt="" />
              </div>
              <input
                type="text"
                placeholder={placeholder}
                className="placeholder:text-theme bg-transparent focus:outline-none flex-grow font-bold text-xs sm:text-[15.04px] text-theme w-full"
              />
            </div>
            <div className="flex items-center justify-around sm:justify-between w-full cxs:w-auto ">
              <div className="flex -pl-2 pr-2 ">
                <button className="w-[38px] h-[38px]">
                  <img
                    src={"/images/miceicon.svg"}
                    className="w-full h-full"
                    alt="mic"
                  />
                </button>
              </div>
              <button className="pl-0 lg:pl-[8px] ">
                <div className="rounded-l-[4px] overflow-hidden">
                  <div className="w-[150px] sm:w-[157.21px] h-[60.03px] flex items-center bg-[#ff8267] rounded-r-full ">
                    <span className="flex items-center ml-3.5 sm:ml-4 text-center rounded-r-full  w-full h-full text-sm sm:text-[20.12px] capitalize text-theme overflow-hidden font-medium relative">
                      Search
                      <div className="flex items-center pl-3.5 bg-[#ff957e] w-[55px] h-[70px] absolute right-[3px] top-[0px] rotate-[375deg] text-[20.12px]">
                        <svg
                          width="25"
                          height="24"
                          className="rotate-[340deg] relative bottom-1"
                          viewBox="0 0 25 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.45497 0.15979C11.7759 0.15979 14.0018 1.08178 15.6429 2.72293C17.2841 4.36408 18.2061 6.58996 18.2061 8.9109C18.2061 11.0785 17.4117 13.071 16.1058 14.6059L16.4693 14.9694H17.5329L24.2645 21.701L22.245 23.7205L15.5134 16.9888V15.9252L15.1499 15.5617C13.5618 16.9168 11.5426 17.6614 9.45497 17.662C7.13403 17.662 4.90815 16.74 3.267 15.0989C1.62585 13.4577 0.703857 11.2318 0.703857 8.9109C0.703857 6.58996 1.62585 4.36408 3.267 2.72293C4.90815 1.08178 7.13403 0.15979 9.45497 0.15979ZM9.45497 2.85244C6.08916 2.85244 3.39651 5.54509 3.39651 8.9109C3.39651 12.2767 6.08916 14.9694 9.45497 14.9694C12.8208 14.9694 15.5134 12.2767 15.5134 8.9109C15.5134 5.54509 12.8208 2.85244 9.45497 2.85244Z"
                            fill="#3A4E5F"
                          />
                        </svg>
                      </div>
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
