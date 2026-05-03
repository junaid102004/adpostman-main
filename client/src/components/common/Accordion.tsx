import React, { useState } from "react";
import { MaterialSymbolsAddRounded, MdiMinus } from "@/icons/MaterialSymbolsCalendarToday";

// Define props for the Accordion component
interface AccordionProps {
  openIcon?: React.ReactNode;  // The icon to display when the accordion is closed
  closeIcon?: React.ReactNode; // The icon to display when the accordion is open
  // title: string; // The title or question of the accordion
}

const Accordion: React.FC<AccordionProps> = ({ openIcon, closeIcon }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  // Default to plus and minus icons if not passed as props
  const defaultOpenIcon = openIcon || <MaterialSymbolsAddRounded />;
  const defaultCloseIcon = closeIcon || <MdiMinus />;

  return (
    <div
      id="accordion-color"
      data-accordion="collapse"
      data-active-classes=""
      className={`border rounded-[10px] ${openIcon?'bg-transparent':"bg-white"} border mb-3`}
    >
      <h2 id="accordion-color-heading-1">
        <button
          onClick={toggleAccordion}
          className="flex items-center justify-between w-full p-5 font-medium text-sub-theme gap-3 cursor-pointer"
        >
          <span>what is flowbite </span>

          {/* Render icons based on the open/close state */}
          <div className={`w-[30px] h-[30px] ${openIcon?'bg-transparent':"bg-gray-300"}  flex items-center justify-center`}>
            {isOpen ? defaultCloseIcon : defaultOpenIcon}  {/* Show the close icon when open, and open icon when closed */}
          </div>
        </button>
      </h2>

      {/* Accordion content */}
      <div
        id="accordion-color-body-1"
        className={`${isOpen ? "block" : "hidden"}`}
        aria-labelledby="accordion-color-heading-1"
      >
        <div className="p-5 ">
          <p className="mb-2 text-sub-theme dark:text-gray-400">
            Flowbite is an open-source library of interactive components built
            on top of Tailwind CSS including buttons, dropdowns, modals,
            navbars, and more.
          </p>
          <p className="text-sub-theme">
            Check out this guide to learn how to{" "}
            {/* <a
              href="/docs/getting-started/introduction/"
              className="text-blue-600 dark:text-blue-500 hover:underline"
            >
              get started
            </a>{" "} */}
            and start developing websites even faster with components on top of
            Tailwind CSS.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
