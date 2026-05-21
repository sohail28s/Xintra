// // // import React, { useState } from 'react';
// // // import ReactApexChart from 'react-apexcharts';
// // // import { ChevronDown } from 'lucide-react';
// // // import { series } from '../../Data/DashboardData.js';

// // // export const options = {
// // //   chart: {
// // //     type: "line",
// // //     stacked: false,
// // //     toolbar: { show: false },
// // //     zoom: { enabled: false }, 
// // //     fontFamily: "Poppins, sans-serif",
// // //     width: "100%",
// // //   },
// // //   colors: ["#5c67f7", "#F8F8F9", "#e354d4"],
// // //   stroke: {
// // //     width: [0, 2, 2],
// // //     curve: "smooth",
// // //     dashArray: [0, 0, 0],
// // //   },
// // //   plotOptions: {
// // //     bar: {
// // //       columnWidth: "18%",
// // //       borderRadius: 3,
// // //     },
// // //   },
// // //   fill: {
// // //     opacity: [1, 1, 1],
// // //     type: ["solid", "solid", "solid"],
// // //   },
// // //   labels: [
// // //     "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
// // //     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
// // //   ],
// // //   markers: {
// // //     size: 0, 
// // //     hover: { size: 5 },
// // //   },
// // //   xaxis: {
// // //     type: "category",
// // //     axisBorder: { show: false },
// // //     axisTicks: { show: false },
// // //     labels: {
// // //       style: {
// // //         colors: "#8c9097",
// // //         fontSize: "11px",
// // //         fontWeight: 500,
// // //       },
// // //     },
// // //     tooltip: { enabled: false },
// // //     crosshairs: {
// // //       show: true,
// // //       width: "tickWidth",
// // //       position: "back",
// // //       fill: {
// // //         type: "solid",
// // //         color: "rgba(236, 243, 251, 0.4)",
// // //       },
// // //       stroke: {
// // //         width: 0,
// // //       },
// // //     },
// // //   },
// // //   yaxis: {
// // //     labels: {
// // //       style: {
// // //         colors: "#8c9097",
// // //         fontSize: "11px",
// // //         fontWeight: 500,
// // //       },
// // //     },
// // //     min: 0,
// // //     max: 800,
// // //     tickAmount: 4,
// // //   },
// // //   grid: {
// // //     borderColor: "#ecf3fb",
// // //     strokeDashArray: 3,
// // //     yaxis: { lines: { show: true } },
// // //     xaxis: { lines: { show: false } },
// // //   },
// // //   tooltip: {
// // //     shared: true,
// // //     intersect: false,
// // //     theme: "light",

// // //     y: {
// // //       formatter: function (val) {
// // //         return val + "%";
// // //       }
// // //     }
// // //   },
// // //   legend: {
// // //     show: false,
// // //   },
// // // };

// // // const SalesOverview = () => {
 
// // //   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

// // //   return (
// // //     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100">
      
// // //       <div className="flex justify-between items-center p-4 border-b border-gray-50">
// // //         <h6 className="text-base font-medium text-gray-800 m-0 leading-none">
// // //           Sales Overview
// // //         </h6>
        
// // //         <div className="relative">
// // //           <button 
// // //             onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
// // //             className="flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1.5 rounded border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer"
// // //           >
// // //             Sort By <ChevronDown size={14} />
// // //           </button>

// // //           {isDropdownOpen && (
// // //             <div className="absolute top-8 right-0 bg-white border border-gray-100 shadow-md rounded-md w-32 z-20 py-2">
// // //               <ul className="flex flex-col m-0 list-none px-0 text-sm">
// // //                 <li className="px-4 py-1.5 hover:bg-gray-50 cursor-pointer text-theme-blue font-medium">This Week</li>
// // //                 <li className="px-4 py-1.5 hover:bg-gray-50 cursor-pointer text-gray-600">Last Week</li>
// // //                 <li className="px-4 py-1.5 hover:bg-gray-50 cursor-pointer text-gray-600">This Month</li>
// // //               </ul>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
      
// // //       <div className="p-4 pt-2 flex-1 w-full min-h-[300px]">
// // //         <ReactApexChart 
// // //           options={options} 
// // //           series={series} 
// // //           type="line" 
// // //           height={315} 
// // //           width="100%" 
// // //         />
// // //       </div>

// // //       <div className="flex justify-center flex-wrap gap-4 sm:gap-6 pb-5 -mt-2 px-4">
        
// // //         <div className="flex items-center cursor-pointer">
// // //           <span className="w-2 h-2 shrink-0 rounded-full bg-[#5c67f7] mr-2"></span>
// // //           <span className="text-xs font-medium text-gray-700 leading-none">Growth</span>
// // //         </div>

// // //         <div className="flex items-center cursor-pointer">
// // //           <span className="w-2 h-2 shrink-0 rounded-full bg-[#F8F8F9] mr-2 border border-gray-200"></span>
// // //           <span className="text-xs font-medium text-gray-700 leading-none">Profit</span>
// // //         </div>

// // //         <div className="flex items-center cursor-pointer">
// // //           <span className="w-2 h-2 shrink-0 rounded-full bg-[#e354d4] mr-2"></span>
// // //           <span className="text-xs font-medium text-gray-700 leading-none">Sales</span>
// // //         </div>

// // //       </div>

// // //     </div>
// // //   );
// // // };

// // // export default SalesOverview;






import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ChevronDown } from 'lucide-react';
import { series } from '../../../Data/Dashboard/SalesData.js';

const SalesOverview = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // 1. Create a state to track dark mode live
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  // 2. Watch the HTML tag for changes when the Sun/Moon button is clicked
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // 3. Move options INSIDE the component so it re-renders with the new colors!
  const options = {
    chart: {
      type: "line",
      stacked: false,
      toolbar: { show: false },
      zoom: { enabled: false }, 
      fontFamily: "Poppins, sans-serif",
      width: "100%",
    },
    // DYNAMIC COLORS: The Profit line switches to #212529 instantly now
    colors: ["#5c67f7", isDark ? '#212529' : '#F8F8F9', "#e354d4"],
    stroke: {
      width: [0, 2, 2],
      curve: "smooth",
      dashArray: [0, 0, 0],
    },
    plotOptions: {
      bar: {
        columnWidth: "18%",
        borderRadius: 3,
      },
    },
    fill: {
      opacity: [1, 1, 1],
      type: ["solid", "solid", "solid"],
    },
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ],
    markers: {
      size: 0, 
      hover: { size: 5 },
    },
    xaxis: {
      type: "category",
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: isDark ? '#a3aed1' : '#8c9097',
          fontSize: "11px",
          fontWeight: 500,
        },
      },
      tooltip: { enabled: false },
      crosshairs: {
        show: true,
        width: "tickWidth",
        position: "back",
        fill: {
          type: "solid",
          color: "rgba(236, 243, 251, 0.4)",
        },
        stroke: {
          width: 0,
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: isDark ? '#a3aed1' : '#8c9097',
          fontSize: "11px",
          fontWeight: 500,
        },
      },
      min: 0,
      max: 800,
      tickAmount: 4,
    },
    grid: {
      borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#ecf3fb',
      strokeDashArray: 3,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    tooltip: {
      shared: true,
      intersect: false,
      theme: isDark ? 'dark' : 'light',
      y: {
        formatter: function (val) {
          return val + "%";
        }
      }
    },
    legend: {
      show: false,
    },
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Sales Overview
        </h6>
        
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
      
      <div className="p-4 pt-2 flex-1 w-full min-h-[300px]">
        {/* We add a key tied to isDark to force ApexCharts to redraw perfectly */}
        <ReactApexChart 
          key={isDark ? 'dark' : 'light'}
          options={options} 
          series={series} 
          type="line" 
          height={315} 
          width="100%" 
        />
      </div>

      <div className="flex justify-center flex-wrap gap-4 sm:gap-6 pb-5 -mt-2 px-4">
        
        <div className="flex items-center cursor-pointer">
          <span className="w-2 h-2 shrink-0 rounded-full bg-[#5c67f7] mr-2"></span>
          <span className="text-xs font-medium text-gray-700 dark:text-dark-text-main leading-none">Growth</span>
        </div>

        <div className="flex items-center cursor-pointer">
          {/* Legend dot updates live alongside the chart */}
          <span className={`w-2 h-2 shrink-0 rounded-full mr-2 border transition-colors ${isDark ? 'bg-[#212529] border-dark-border' : 'bg-[#F8F8F9] border-gray-200'}`}></span>
          <span className="text-xs font-medium text-gray-700 dark:text-dark-text-main leading-none">Profit</span>
        </div>

        <div className="flex items-center cursor-pointer">
          <span className="w-2 h-2 shrink-0 rounded-full bg-[#e354d4] mr-2"></span>
          <span className="text-xs font-medium text-gray-700 dark:text-dark-text-main leading-none">Sales</span>
        </div>

      </div>

    </div>
  );
};

export default SalesOverview;