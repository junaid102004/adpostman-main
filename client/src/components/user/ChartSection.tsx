import React from "react";
import ChartJsComponent from "@/components/user/ChartJsComponent";
import CustomSelect from '@/components/inputFields/CustomSelect'

const 
ChartSection: React.FC = () => {
  // Chart data
  const data = {
    labels: [
      "28 Mar",
      "29 Mar",
      "30 Mar",
      "31 Mar",
      "01 Apr",
      "02 Apr",
      "03 Apr",
    ],
    datasets: [
      {
        label: "Overview 1",
        data: [120, 200, 150, 312, 290, 250, 300],
        borderColor: "#2563EB", 
        backgroundColor: "#2563EB",
        tension: 0.6,
      },
      {
        label: "Overview 2",
        data: [100, 180, 200, 200, 240, 270, 260],
        borderColor: "#16A34A", 
        backgroundColor: "#16A34A",
        borderDash: [5, 5],
        tension: 0.6,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            return `${context.dataset.label}: ${context.raw}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  // CSV Download Handler
  const downloadCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Date,Overview 1,Overview 2"]
        .concat(
          data.labels.map(
            (label, index) =>
              `${label},${data.datasets[0].data[index]},${data.datasets[1].data[index]}`
          )
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sessions_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white w-full px-2 py-2 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-1">
        <h1 className="text-[14px] font-bold text-theme">Sessions Overview</h1>
        <div className="w-[120px]">
                 <CustomSelect
                  options={[
                    { value: '7', label: 'Last 7 days' },
                    { value: '30', label: 'Last 30 days' },
                  ]}
                  placeholder="Last 7 days"
                  textClass={"text-xs text-theme"}
                  parentClass="border rounded text-theme pl-3 py-1"
                />
                </div>
      </div>
      <div className="w-full">
        <ChartJsComponent data={data} options={options} />
      </div>
      <div className="flex justify-between items-center mt-1">
        <p className="text-[11px] text-theme">
          Here is the CSV file. You can download
        </p>
        <button
          onClick={downloadCSV}
          className="bg-green-500 text-white  py-1 px-2 rounded text-[11px] hover:bg-green-600"
        >
          Download CSV
        </button>
      </div>
    </div>
  );
};

export default ChartSection;
