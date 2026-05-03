import React from "react";
import Accordion from "@/components/common/Accordion";
// import { MdiArrowDown, MdiArrowUp } from "@/icons/MaterialSymbolsCalendarToday";
import { BsArrow90DegUp ,BsArrow90DegDown} from "react-icons/bs";
import MaterialSymbolsArrowClose from "@/icons/ArrowClose";
import MaterialSymbolsArrowCloseAlt from "@/icons/ArrowOpen";
const Faqs: React.FC = () => {
  return (
    <div className="grid grid-cols-1 w-full items-center gap-5 px-4">
      <Accordion 
        // title="What is Flowbite?"
        openIcon={<MaterialSymbolsArrowCloseAlt />}   // Pass the downward arrow icon when the accordion is closed
        closeIcon={<MaterialSymbolsArrowClose />}    // Pass the upward arrow icon when the accordion is open
      />
      <Accordion 
        // title="What is Flowbite?"
        openIcon={<MaterialSymbolsArrowCloseAlt />}   // Pass the downward arrow icon when the accordion is closed
        closeIcon={<MaterialSymbolsArrowClose />}    // Pass the upward arrow icon when the accordion is open
      />
  <Accordion 
        // title="What is Flowbite?"
        openIcon={<MaterialSymbolsArrowCloseAlt />}   // Pass the downward arrow icon when the accordion is closed
        closeIcon={<MaterialSymbolsArrowClose />}    // Pass the upward arrow icon when the accordion is open
      />
    </div>
  );
};

export default Faqs;
