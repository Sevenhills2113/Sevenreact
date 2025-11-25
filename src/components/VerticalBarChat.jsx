import React from "react";
import { Bar } from "react-chartjs-2";
import "./Vertical.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
 
// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
 
const VerticalBarChart = () => {
  const data = {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        label: "Dataset 1",
        data: [200, 40, 190, 45, 180, 55, 200],
        backgroundColor: "rgba(230, 241, 13, 0.91)",
      },
      {
        label: "Dataset 2",
        data: [128, 88, 160, 75, 120, 45, 0],
        backgroundColor: "rgba(53, 162, 235, 0.91)",
      },
    ],
  };
 
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
      title: {
        display: true,
        text: "Vertical Bar Chart Example",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
 
  return (
    <div className="chart-container">
      <Bar data={data} options={options} />
    </div>
  );
};
 
export default VerticalBarChart;
 