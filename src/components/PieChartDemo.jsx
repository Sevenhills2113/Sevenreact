
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import './Vertical.css'

ChartJS.register(ArcElement, Tooltip, Legend);

export const data = {
  datasets: [
    {
      label: '# of Votes',
      data: [10, 12, 9, 5, 2, 3],
      backgroundColor: [
        'rgba(246, 48, 91, 0.92)',
        'rgba(21, 149, 234, 0.94)',
        'rgba(251, 195, 53, 0.92)',
        'rgba(22, 232, 232, 0.92)',
        'rgba(99, 24, 248, 0.89)',
        'rgba(246, 130, 13, 0.97)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    },
  ],
  labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
  
};

const PieChartDemo = () => {
  return (
    <div className='Pie-chart-container'>
      <Pie data={data} />
    </div>
  );
}

export default PieChartDemo;