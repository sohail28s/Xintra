// import React from 'react';
// import ReactApexChart from 'react-apexcharts';
// import { MoreVertical, TrendingUp, ArrowRight } from 'lucide-react';
// import { orderStatValues, orderStatLabels, orderStatColors } from '../../Data/DashboardData.js';

// const OrderStatistics = () => {

//   const optionsOrderStats = {
//     chart: {
//       type: 'donut',
//       fontFamily: 'Poppins, sans-serif',
//       width: '100%',
//     },
//     labels: orderStatLabels, 
    
//     colors: orderStatColors, 
//     plotOptions: {
//       pie: {
//         startAngle: -90,
//         endAngle: 90,
//         offsetY: 10, 
//         donut: {
//           size: '75%', 
//           labels: {
//             show: true,
//             name: {
//               show: true,
//               fontSize: '13px', 
//               fontWeight: 500,
//               color: '#8c9097',
//               offsetY: 20
//             },
//             value: {
//               show: true,
//               fontSize: '20px', 
//               fontWeight: 600,
//               color: '#212b37',
//               offsetY: -10,
//             },
//             total: {
//               show: true,
//               showAlways: true,
//               label: 'Total',
//               fontSize: '14px',
//               fontWeight: 500,
//               color: '#8c9097',
//               formatter: function (w) {
//                 return "3,736"; 
//               }
//             }
//           }
//         }
//       }
//     },
//     grid: {
//       padding: {
//         bottom: -60, 
//         top: 0
//       }
//     },
//     dataLabels: { enabled: false },
//     stroke: { width: 0 },
//     tooltip: {
//       enabled: true,
//       theme: 'light',
//       fillSeriesColor: false,
//     },
//     legend: { show: false }
//   };

//   return (
    
//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50 shrink-0">
//         <div className="text-base font-medium text-gray-800 leading-none">
//           Order Statistics
//         </div>
//         <button className="text-gray-400 hover:text-gray-600 bg-gray-50 p-1 rounded transition-colors cursor-pointer border border-gray-100">
//           <MoreVertical size={16} />
//         </button>
//       </div>
//       <div className="px-4 mt-4 flex items-start justify-between shrink-0">
//         <div className="flex flex-col">
//           <div className="flex items-center gap-2 mb-1.5">
           
//             <div className="w-8 h-8 rounded bg-theme-blue/10 text-theme-blue flex items-center justify-center shrink-0">
//               <TrendingUp size={16} strokeWidth={2.5} />
//             </div>
//             <span className="text-xs font-semibold text-gray-500 tracking-wider uppercase">
//               Total Orders
//             </span>
//           </div>
          
//           <div className="flex items-baseline gap-2">
//             <h4 className="text-2xl font-semibold text-gray-800 m-0 leading-none">
//               3,736
//             </h4>
//             <span className="text-xs font-medium text-theme-green flex items-center">
//               <TrendingUp size={14} className="mr-0.5" strokeWidth={3} />
//               0.57%
//             </span>
//           </div>
//         </div>
        
//         <a href="#!" className="text-xs text-theme-blue font-medium hover:underline mt-1">
//           Earnings ?
//         </a>
//       </div>
//       <div className="px-4 relative z-10 w-full flex-1 flex flex-col justify-center min-h-[220px]">
//         <ReactApexChart 
//           options={optionsOrderStats} 
//           series={orderStatValues} 
//           type="donut" 
//           height={250} 
//           width="100%"
//         />
//       </div>

//       <div className="px-4 mb-5 shrink-0">
//         <div className="grid grid-cols-2 gap-y-3 gap-x-2 max-w-[240px] mx-auto">
//           <div className="flex items-center">
       
//             <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-blue mr-2"></span>
//             <span className="text-xs text-gray-600 font-medium">Delivered</span>
//           </div>
//           <div className="flex items-center">
       
//             <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-magenta mr-2"></span>
//             <span className="text-xs text-gray-600 font-medium">Cancelled</span>
//           </div>
//           <div className="flex items-center">
        
//             <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-hotpink mr-2"></span>
//             <span className="text-xs text-gray-600 font-medium">Pending</span>
//           </div>
//           <div className="flex items-center">
         
//             <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-coral mr-2"></span>
//             <span className="text-xs text-gray-600 font-medium">Returned</span>
//           </div>
//         </div>
//       </div>

//       <div className="p-4 border-t border-dashed border-gray-100 shrink-0">
  
//         <button className="w-full flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-theme-blue border border-theme-blue/30 rounded hover:bg-theme-blue hover:text-white transition-all duration-200">
//           Complete Statistics <ArrowRight size={16} />
//         </button>
//       </div>

//     </div>
//   );
// };

// export default OrderStatistics;





import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { MoreVertical, TrendingUp, ArrowRight } from 'lucide-react';
import { orderStatValues, orderStatLabels, orderStatColors } from '../../../Data/Dashboard/SalesData.js';

const OrderStatistics = () => {

  const optionsOrderStats = {
    chart: {
      type: 'donut',
      fontFamily: 'Poppins, sans-serif',
      width: '100%',
    },
    labels: orderStatLabels, 
    colors: orderStatColors, 
    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 90,
        offsetY: 10, 
        donut: {
          size: '75%', 
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '13px', 
              fontWeight: 500,
              // STRATEGY: We use the muted text color for the label name
              color: '#8c9097', 
              offsetY: 20
            },
            value: {
              show: true,
              fontSize: '20px', 
              fontWeight: 600,
              // STRATEGY: This detects the 'dark' class on <html> to swap the center number color
              color: document.documentElement.classList.contains('dark') ? '#ffffff' : '#212b37',
              offsetY: -10,
            },
            total: {
              show: true,
              showAlways: true,
              label: 'Total',
              fontSize: '14px',
              fontWeight: 500,
              color: '#8c9097',
              formatter: function (w) {
                return "3,736"; 
              }
            }
          }
        }
      }
    },
    grid: {
      padding: {
        bottom: -60, 
        top: 0
      }
    },
    dataLabels: { enabled: false },
    stroke: { width: 0 },
    // APEXCHART TOOLTIP THEME
    tooltip: {
      enabled: true,
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    },
    legend: { show: false }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <div className="text-base font-medium text-gray-800 dark:text-dark-text-title leading-none">
          Order Statistics
        </div>
        <button className="text-gray-400 dark:text-dark-text-main hover:text-gray-600 bg-gray-50 dark:bg-dark-input p-1 rounded transition-colors cursor-pointer border border-gray-100 dark:border-dark-border">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Stat Info */}
      <div className="px-4 mt-4 flex items-start justify-between shrink-0">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-8 h-8 rounded bg-theme-blue/10 text-theme-blue flex items-center justify-center shrink-0">
              <TrendingUp size={16} strokeWidth={2.5} />
            </div>
            <span className="text-xs font-semibold text-gray-500 dark:text-dark-text-main tracking-wider uppercase">
              Total Orders
            </span>
          </div>
          
          <div className="flex items-baseline gap-2">
            <h4 className="text-2xl font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
              3,736
            </h4>
            <span className="text-xs font-medium text-theme-green flex items-center">
              <TrendingUp size={14} className="mr-0.5" strokeWidth={3} />
              0.57%
            </span>
          </div>
        </div>
        
        <a href="#!" className="text-xs text-theme-blue font-medium hover:underline mt-1">
          Earnings ?
        </a>
      </div>

      {/* Chart */}
      <div className="px-4 relative z-10 w-full flex-1 flex flex-col justify-center min-h-[220px]">
        <ReactApexChart 
          options={optionsOrderStats} 
          series={orderStatValues} 
          type="donut" 
          height={250} 
          width="100%"
        />
      </div>

      {/* Legend Grid */}
      <div className="px-4 mb-5 shrink-0">
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 max-w-[240px] mx-auto">
          <div className="flex items-center">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-blue mr-2"></span>
            <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium">Delivered</span>
          </div>
          <div className="flex items-center">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-magenta mr-2"></span>
            <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium">Cancelled</span>
          </div>
          <div className="flex items-center">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-hotpink mr-2"></span>
            <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium">Pending</span>
          </div>
          <div className="flex items-center">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-theme-coral mr-2"></span>
            <span className="text-xs text-gray-600 dark:text-dark-text-main font-medium">Returned</span>
          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="p-4 border-t border-dashed border-gray-100 dark:border-dark-border shrink-0">
        <button className="w-full flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-theme-blue border border-theme-blue/30 dark:border-theme-blue/20 rounded hover:bg-theme-blue hover:text-white transition-all duration-200">
          Complete Statistics <ArrowRight size={16} />
        </button>
      </div>

    </div>
  );
};

export default OrderStatistics;