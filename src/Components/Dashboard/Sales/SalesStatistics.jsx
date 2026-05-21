// import React, { useState } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import { ChevronDown } from 'lucide-react';
// import { seriesSalesStat } from '../../Data/DashboardData.js';

// const SalesStatistics = () => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  
//   const options = {
//     chart: {
//       type: 'bar',
//       stacked: true,
//       toolbar: { show: false },
//       fontFamily: 'Poppins, sans-serif',
//       width: '100%',
//     },
//     colors: ['#5c67f7', '#e354d4', '#ff8e6f'],
//     plotOptions: {
//       bar: {
//         horizontal: false,
//         columnWidth: '18%', 
//         borderRadius: 4, 
//         borderRadiusApplication: 'end',
//       },
//     },
//     dataLabels: {
//       enabled: false, 
//     },
//     stroke: {
//       width: 0, 
//     },
//     xaxis: {
//       categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
//       axisBorder: { show: false },
//       axisTicks: { show: false },
//       labels: {
//         style: {
//           colors: '#8c9097',
//           fontSize: '11px',
//           fontWeight: 500,
//         },
//       },
//     },
//     yaxis: {
//       min: 0,
//       max: 400, 
//       tickAmount: 4,
//       labels: {
//         style: {
//           colors: '#8c9097',
//           fontSize: '11px',
//           fontWeight: 500,
//         },
//       },
//     },
//     grid: {
//       borderColor: '#ecf3fb', 
//       strokeDashArray: 3,
//       yaxis: { lines: { show: true } },
//       xaxis: { lines: { show: false } },
//       padding: {
//         top: 0,
//         right: 0,
//         bottom: 0,
//         left: 10
//       }
//     },
//     tooltip: {
//       shared: true,
//       intersect: false,
//       theme: 'light',
//       y: {
//         formatter: function (val) {
//           return val + " Sales";
//         }
//       }
//     },
//     legend: {
//       show: false 
//     },
//     fill: {
//       opacity: 1
//     }
//   };

//   return (
   
//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 relative">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50">
//         <div className="text-base font-medium text-gray-800 leading-none">
//           Sales Statistics
//         </div>
        
//         <div className="relative">
//           <button 
//             onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
//             className="flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1.5 rounded border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer"
//           >
//             Sort By <ChevronDown size={14} />
//           </button>

//           {isDropdownOpen && (
//             <div className="absolute top-8 right-0 bg-white border border-gray-100 shadow-md rounded-md w-32 z-20 py-2">
//               <ul className="flex flex-col m-0 list-none px-0 text-sm">
//                 <li className="px-4 py-1.5 hover:bg-gray-50 cursor-pointer text-theme-blue font-medium">This Week</li>
//                 <li className="px-4 py-1.5 hover:bg-gray-50 cursor-pointer text-gray-600">Last Week</li>
//                 <li className="px-4 py-1.5 hover:bg-gray-50 cursor-pointer text-gray-600">This Month</li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="px-4 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
 
//         <div className="bg-gray-50 border border-dashed border-gray-200 rounded-md p-3 flex flex-col justify-center items-center text-center">
//           <span className="text-xs text-gray-600 font-medium mb-1">Total Sales</span>
//           <p className="text-lg font-semibold text-gray-800 m-0 leading-none">$3.478B</p>
//         </div>
        
//         <div className="bg-gray-50 border border-dashed border-gray-200 rounded-md p-3 flex flex-col justify-center items-center text-center">
//           <span className="text-xs text-gray-600 font-medium mb-1">This Year</span>
//           <p className="text-lg font-semibold text-theme-green m-0 leading-none">4,25,349</p>
//         </div>

//         <div className="bg-gray-50 border border-dashed border-gray-200 rounded-md p-3 flex flex-col justify-center items-center text-center">
//           <span className="text-xs text-gray-600 font-medium mb-1">Last Year</span>
      
//           <p className="text-lg font-semibold text-theme-red m-0 leading-none">3,41,622</p>
//         </div>
//       </div>

//       <div className="px-4 mt-2 flex-1 w-full min-h-[250px] relative z-10">
//         <ReactApexChart 
//           options={options} 
//           series={seriesSalesStat} 
//           type="bar" 
//           height={265} 
//           width="100%" 
//         />
//       </div>

//       <div className="flex justify-center flex-wrap gap-4 sm:gap-6 pb-5 px-4 -mt-2">
//         <div className="flex items-center cursor-pointer">
//           <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-blue mr-2"></span>
//           <span className="text-xs font-medium text-gray-700">Total</span>
//         </div>
//         <div className="flex items-center cursor-pointer">
//           <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-magenta mr-2"></span>
//           <span className="text-xs font-medium text-gray-700">This Year</span>
//         </div>
//         <div className="flex items-center cursor-pointer">
//           <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-coral mr-2"></span>
//           <span className="text-xs font-medium text-gray-700">Last Year</span>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default SalesStatistics;






import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ChevronDown } from 'lucide-react';
import { seriesSalesStat } from '../../../Data/Dashboard/SalesData.js';

const SalesStatistics = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const options = {
    chart: {
      type: 'bar',
      stacked: true,
      toolbar: { show: false },
      fontFamily: 'Poppins, sans-serif',
      width: '100%',
    },
    colors: ['#5c67f7', '#e354d4', '#ff8e6f'],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '18%', 
        borderRadius: 4, 
        borderRadiusApplication: 'end',
      },
    },
    dataLabels: {
      enabled: false, 
    },
    stroke: {
      width: 0, 
    },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          // Dynamic text color for x-axis
          colors: document.documentElement.classList.contains('dark') ? '#a3aed1' : '#8c9097',
          fontSize: '11px',
          fontWeight: 500,
        },
      },
    },
    yaxis: {
      min: 0,
      max: 400, 
      tickAmount: 4,
      labels: {
        style: {
          // Dynamic text color for y-axis
          colors: document.documentElement.classList.contains('dark') ? '#a3aed1' : '#8c9097',
          fontSize: '11px',
          fontWeight: 500,
        },
      },
    },
    grid: {
      // Dynamic grid lines based on theme
      borderColor: document.documentElement.classList.contains('dark') ? 'rgba(255,255,255,0.05)' : '#ecf3fb', 
      strokeDashArray: 3,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 10
      }
    },
    tooltip: {
      shared: true,
      intersect: false,
      // Dynamic tooltip theme
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
      y: {
        formatter: function (val) {
          return val + " Sales";
        }
      }
    },
    legend: {
      show: false 
    },
    fill: {
      opacity: 1
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border relative transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <div className="text-base font-medium text-gray-800 dark:text-dark-text-title leading-none">
          Sales Statistics
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
            className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-2 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors cursor-pointer"
          >
            Sort By <ChevronDown size={14} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-8 right-0 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border shadow-md rounded-md w-32 z-20 py-2">
              <ul className="flex flex-col m-0 list-none px-0 text-sm">
                <li className="px-4 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer text-theme-blue font-medium transition-colors">This Week</li>
                <li className="px-4 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer text-gray-600 dark:text-dark-text-main transition-colors">Last Week</li>
                <li className="px-4 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer text-gray-600 dark:text-dark-text-main transition-colors">This Month</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-gray-50 dark:bg-dark-input border border-dashed border-gray-200 dark:border-dark-border rounded-md p-3 flex flex-col justify-center items-center text-center transition-colors">
          <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium mb-1">Total Sales</span>
          <p className="text-lg font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">$3.478B</p>
        </div>
        
        <div className="bg-gray-50 dark:bg-dark-input border border-dashed border-gray-200 dark:border-dark-border rounded-md p-3 flex flex-col justify-center items-center text-center transition-colors">
          <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium mb-1">This Year</span>
          <p className="text-lg font-semibold text-theme-green m-0 leading-none">4,25,349</p>
        </div>

        <div className="bg-gray-50 dark:bg-dark-input border border-dashed border-gray-200 dark:border-dark-border rounded-md p-3 flex flex-col justify-center items-center text-center transition-colors">
          <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium mb-1">Last Year</span>
          <p className="text-lg font-semibold text-theme-red m-0 leading-none">3,41,622</p>
        </div>
      </div>

      <div className="px-4 mt-2 flex-1 w-full min-h-[250px] relative z-10">
        <ReactApexChart 
          options={options} 
          series={seriesSalesStat} 
          type="bar" 
          height={265} 
          width="100%" 
        />
      </div>

      <div className="flex justify-center flex-wrap gap-4 sm:gap-6 pb-5 px-4 -mt-2">
        <div className="flex items-center cursor-pointer">
          <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-blue mr-2"></span>
          <span className="text-xs font-medium text-gray-700 dark:text-dark-text-main">Total</span>
        </div>
        <div className="flex items-center cursor-pointer">
          <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-magenta mr-2"></span>
          <span className="text-xs font-medium text-gray-700 dark:text-dark-text-main">This Year</span>
        </div>
        <div className="flex items-center cursor-pointer">
          <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-coral mr-2"></span>
          <span className="text-xs font-medium text-gray-700 dark:text-dark-text-main">Last Year</span>
        </div>
      </div>

    </div>
  );
};

export default SalesStatistics;