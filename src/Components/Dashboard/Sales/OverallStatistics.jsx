// import React from 'react';
// import ReactApexChart from 'react-apexcharts';
// import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
// import { overallData } from '../../Data/DashboardData';


// const OverallStatistics = () => {
//   return (
   
//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50">
//         <div className="text-base font-medium text-gray-800 leading-none">
//           Overall Statistics
//         </div>
//         <a 
//           href="#!" 
//           className="text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1.5 rounded border border-gray-100 hover:bg-gray-100 transition-colors"
//         >
//           View All
//         </a>
//       </div>

//       <div className="flex flex-col w-full flex-1">
//         {overallData.map((item, index) => {
          
          
//           const chartOptions = {
//             chart: {
//               type: 'line',
//               sparkline: { enabled: true }, 
//               animations: { enabled: false },
//               zoom: { enabled: false }
//             },
//             stroke: {
//               curve: 'smooth',
//               width: 2
//             },
//             colors: [item.color], 
//             labels: ['1', '2', '3', '4', '5', '6', '7', '8'], 
//             tooltip: {
//               fixed: { enabled: false },
//               theme: 'light',
//               x: { 
//                 show: true 
//               }, 
//               y: {
//                 title: {
//                   formatter: function () {
//                     return item.title + ':'; 
//                   }
//                 },
//                 formatter: function (val) {
//                   return val; 
//                 }
//               },
//               marker: { show: true }
//             }
//           };

//           return (
//             <div 
//               key={item.id} 
//               className={`flex justify-between items-center px-4 py-4 sm:px-5 hover:bg-gray-50/50 transition-colors ${index !== overallData.length - 1 ? 'border-b border-gray-50' : ''}`}
//             >
              
//               <div className="flex flex-col">
//                 <p className="text-sm text-gray-500 font-medium mb-1.5 leading-none">{item.title}</p>
//                 <div className="flex items-baseline gap-2">
//                   <h6 className="text-lg font-semibold text-gray-800 m-0 leading-none">
//                     {item.value}
//                   </h6>
//                   <span className={`text-xs font-medium flex items-center ${item.isIncrease ? 'text-theme-green' : 'text-theme-red'}`}>
//                     {item.change} 
//                     {item.isIncrease ? <TrendingUp size={14} className="ml-0.5" strokeWidth={2.5} /> : <TrendingDown size={14} className="ml-0.5" strokeWidth={2.5} />}
//                   </span>
//                 </div>
//               </div>

//               <div className="flex flex-col items-end w-28 shrink-0">
             
//                 <div className="w-full h-8 cursor-pointer">
//                   <ReactApexChart 
//                     options={chartOptions} 
//                     series={[{ data: item.chartData }]} 
//                     type="line" 
//                     height={32} 
//                     width="100%" 
//                   />
//                 </div>
                
//                 <a href="#!" className="text-[11px] text-gray-700 hover:text-theme-blue font-medium mt-1 flex items-center transition-colors">
//                   See more <ArrowRight size={12} className="ml-0.5" strokeWidth={2.5} />
//                 </a>
//               </div>

//             </div>
//           );
//         })}
//       </div>

//     </div>
//   );
// };

// export default OverallStatistics;





import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
import { overallData } from '../../../Data/Dashboard/SalesData';


const OverallStatistics = () => {
  return (
   
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <div className="text-base font-medium text-gray-800 dark:text-dark-text-title leading-none">
          Overall Statistics
        </div>
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All
        </a>
      </div>

      <div className="flex flex-col w-full flex-1">
        {overallData.map((item, index) => {
          
          const chartOptions = {
            chart: {
              type: 'line',
              sparkline: { enabled: true }, 
              animations: { enabled: false },
              zoom: { enabled: false }
            },
            stroke: {
              curve: 'smooth',
              width: 2
            },
            colors: [item.color], 
            labels: ['1', '2', '3', '4', '5', '6', '7', '8'], 
            tooltip: {
              fixed: { enabled: false },
              // Uses document check to ensure tooltip theme matches
              theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
              x: { 
                show: true 
              }, 
              y: {
                title: {
                  formatter: function () {
                    return item.title + ':'; 
                  }
                },
                formatter: function (val) {
                  return val; 
                }
              },
              marker: { show: true }
            }
          };

          return (
            <div 
              key={item.id} 
              className={`flex justify-between items-center px-4 py-4 sm:px-5 hover:bg-gray-50/50 dark:hover:bg-dark-hover transition-colors ${index !== overallData.length - 1 ? 'border-b border-gray-50 dark:border-dark-border' : ''}`}
            >
              
              <div className="flex flex-col">
                <p className="text-sm text-gray-500 dark:text-dark-text-main font-medium mb-1.5 leading-none">{item.title}</p>
                <div className="flex items-baseline gap-2">
                  <h6 className="text-lg font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
                    {item.value}
                  </h6>
                  <span className={`text-xs font-medium flex items-center ${item.isIncrease ? 'text-theme-green' : 'text-theme-red'}`}>
                    {item.change} 
                    {item.isIncrease ? <TrendingUp size={14} className="ml-0.5" strokeWidth={2.5} /> : <TrendingDown size={14} className="ml-0.5" strokeWidth={2.5} />}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end w-28 shrink-0">
             
                <div className="w-full h-8 cursor-pointer">
                  <ReactApexChart 
                    options={chartOptions} 
                    series={[{ data: item.chartData }]} 
                    type="line" 
                    height={32} 
                    width="100%" 
                  />
                </div>
                
                <a href="#!" className="text-[11px] text-gray-700 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-white font-medium mt-1 flex items-center transition-colors">
                  See more <ArrowRight size={12} className="ml-0.5" strokeWidth={2.5} />
                </a>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default OverallStatistics;