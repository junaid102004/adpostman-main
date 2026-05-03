import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register required components for Chart.js
ChartJS.register(
  CategoryScale, // For X-axis (categories)
  LinearScale,   // For Y-axis (linear scale)
  PointElement,  // For the points on the chart
  LineElement,   // For drawing lines
  Title,         // For the chart title
  Tooltip,       // For tooltips
  // Legend         // For legends
);

interface LineChartProps {
  data: any;
  options: any;
}

const ChartJsComponent: React.FC<LineChartProps> = ({ data, options }) => {
  const updatedOptions = {
    ...options,
    maintainAspectRatio: false,
    scales: {
      y: {
        ticks: {
          stepSize: 100, // Set the interval between ticks
        },
      },
    },
  };
  return <div style={{ height: '200px', width: '100%' }}>
  <Line className="w-full h-full" data={data} options={updatedOptions} />
</div>
};

export default ChartJsComponent;
