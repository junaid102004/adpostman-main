import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  Tooltip,
  ArcElement,
  Legend,
  ChartOptions,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = () => {
  const data = {
    labels: ['Social', 'Email', 'Search'],
    datasets: [
      {
        data: [40, 30, 30],
        backgroundColor: ['#34D399', '#60A5FA', '#FBBF24'],
      },
    ],
  };

  const options: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }, // Valid position value
    },
  };

  return <Doughnut data={data} options={options} />;
};

export default DoughnutChart;
