import React from "react";
import {
  RightTick,
  GridiconsCross,
} from "@/icons/MaterialSymbolsCalendarToday";

const MembershipPlan = () => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="text-left text-theme bg-gray-100">
            <th className="p-4 text-base cxs:text-lg md:text-[21px]"></th>
            <th className="p-4 text-base cxs:text-lg md:text-[21px] text-center border border-[#D9D9D9]">Free</th>
            <th className="p-4 text-base cxs:text-lg md:text-[21px] text-center border-t border-r border-[#D9D9D9]">Basic</th>
            <th className="p-4 text-base cxs:text-lg md:text-[21px] text-center border-t border-r border-[#D9D9D9]">Pro</th>
          </tr>
        </thead>
        <tbody className="text-base cxs:text-lg md:text-[21px] text-theme">
          {/* Row 1 */}
          <tr className="border-t border-b border-x border-[#D9D9D9]">
            <th colSpan={4} className="p-4 text-start font-bold">
              Pricing
            </th>
          </tr>
          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Cost</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>
          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Validity</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>

          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Cost</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center ">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>
          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Validity</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>
        </tbody>
        <tbody className="text-base cxs:text-lg md:text-[21px] text-theme">
          {/* Row 1 */}
          <tr className="border-t border-b border-x border-[#D9D9D9]">
            <th colSpan={4} className="p-4 text-start font-bold">
              Pricing
            </th>
          </tr>
          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Cost</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>
          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Validity</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>

          <tr className="border-t border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Cost</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center ">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>
          <tr className="border-y border-x border-[#D9D9D9] divide-x divide-[#D9D9D9]">
            <td className="p-4">Validity</td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <GridiconsCross color={"#CACACA"} />
              </div>
            </td>
            <td className="p-4 text-center">
              <div className="flex justify-center">
                <RightTick color={"#FF8267"} />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default MembershipPlan;
