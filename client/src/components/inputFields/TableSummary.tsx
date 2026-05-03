import React, { FC } from "react";
import {
  MaterialSymbolsEditSquareOutline,
  HugeiconsDelete01,
} from "@/icons/MaterialSymbolsCalendarToday";

interface Promotion {
  plan: string;
  description: string;
  price: number;
  days: string;
  amount: number;
}

const promotions: Promotion[] = [
  {
    plan: "Free Course",
    description:
      "Lorem Ipsum is simply dummy text printing and typesetting industry.",
    price: 999,
    days: "30 Days",
    amount: 999,
  },
  {
    plan: "Free Course",
    description:
      "Lorem Ipsum is simply dummy text printing and typesetting industry.",
    price: 199,
    days: "03 Days",
    amount: 199,
  },
];

const TableSummary: FC = () => {
  const totalAmount = promotions.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="divide-x-2 divide-gray-300 ">
            <th className="px-4 py-2 text-left font-semibold w-2/6">
              Promotion Plan
            </th>
            <th className="px-4 py-2 text-center font-semibold flex-grow w-1/6">Price</th>
            <th className="px-4 py-2 text-center font-semibold flex-grow w-1/6">Days</th>
            <th className="px-4 py-2 text-center font-semibold flex-grow w-1/6">Amount</th>
            <th className="px-4 py-2 text-left font-semibold w-1/12"></th>
          </tr>
        </thead>
        <tbody>
          {promotions.map((promo, index) => (
            <tr key={index} className="border-t divide-x-2 divide-gray-300">
              <td className="px-4 py-2">
                <div className="font-bold">{promo.plan}</div>
                <div className="text-gray-500 text-sm">{promo.description}</div>
              </td>
              <td className="px-4 py-2 text-center font-semibold">₹ {promo.price}</td>
              <td className="px-4 py-2 text-center font-semibold">{promo.days}</td>
              <td className="px-4 py-2 text-center font-semibold">₹ {promo.amount}</td>
              <td className="px-4 py-2">
                <div className="flex space-x-2">
                  <button className="text-green-500 hover:text-green-700">
                    <MaterialSymbolsEditSquareOutline color={"#358158"} />
                  </button>
                  <button className="text-red-500 hover:text-red-700">
                    <HugeiconsDelete01 color={"#FF8267"} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-gray-100 border-t">
            <td colSpan={3} className="px-4 py-4 text-right font-semibold">
              Total Amount
            </td>
            <td className="px-4 py-4 font-semibold">₹ {totalAmount}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default TableSummary;
