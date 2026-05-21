// import React, { useState } from 'react';
// import { ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';
// import { topSellingData } from '../../Data/DashboardData';

// const TopSellingCategories = () => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   return (
//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-full border border-gray-100">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50">
//         <h6 className="text-base font-medium text-gray-800 m-0 leading-none">
//           Top Selling Categories
//         </h6>
        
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

//       <div className="p-4 flex flex-col justify-center">
        
//         <div className="flex justify-between items-end mb-3">
//           <span className="text-sm font-medium text-gray-500 leading-none">Overall Sales</span>
//           <div className="flex items-baseline gap-2 leading-none">
//             <span className="text-theme-green text-xs font-medium flex items-center">
//               2.74% <TrendingUp size={14} className="ml-0.5" strokeWidth={2.5} />
//             </span>
//             <span className="text-xl font-semibold text-gray-800">1,25,875</span>
//           </div>
//         </div>

//         <div className="flex gap-1 h-1.5 w-full">
//           <div className="bg-theme-blue w-[25%] rounded-full"></div>
//           <div className="bg-theme-magenta w-[20%] rounded-full"></div>
//           <div className="bg-theme-hotpink w-[20%] rounded-full"></div>
//           <div className="bg-theme-coral w-[15%] rounded-full"></div>
//           <div className="bg-theme-purple w-[20%] rounded-full"></div>
//         </div>
        
//       </div>

//       <div className="flex-1 w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-4 pb-4">
//         <table className="w-full text-left border-collapse min-w-[250px]">
//           <tbody>
//             {topSellingData.map((item, index) => (
//               <tr 
//                 key={item.id} 
//                 className={`border-gray-50 hover:bg-gray-50/50 transition-colors ${index !== 0 ? 'border-t' : ''}`}
//               >
                
//                 <td className="py-3 pr-3">
//                   <div className="flex items-center gap-2.5">
//                     <span className={`w-2.5 h-2.5 shrink-0 rounded-full border-2 bg-transparent ${item.ringColor}`}></span>
//                     <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{item.name}</span>
//                   </div>
//                 </td>
                
//                 <td className="py-3 px-3 text-sm text-gray-800 font-semibold">
//                   {item.value}
//                 </td>
                
//                 <td className="py-3 px-3 text-xs font-medium text-gray-400 whitespace-nowrap">
//                   {item.gross}
//                 </td>
//                 <td className="py-3 pl-3 text-right">
//                   <span className={`${item.badgeBg} text-white px-2 py-1 rounded flex items-center justify-center gap-0.5 w-max ml-auto text-[10px] sm:text-xs font-medium tracking-wide shrink-0`}>
//                     {item.change} 
//                     {item.isIncrease ? <TrendingUp size={12} strokeWidth={2.5} /> : <TrendingDown size={12} strokeWidth={2.5} />}
//                   </span>
//                 </td>

//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// };

// export default TopSellingCategories;






import React, { useState } from 'react';
import { ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';
import { topSellingData } from '../../../Data/Dashboard/SalesData.js';

const TopSellingCategories = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-full border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Top Selling Categories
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

      <div className="p-4 flex flex-col justify-center">
        
        <div className="flex justify-between items-end mb-3">
          <span className="text-sm font-medium text-gray-500 dark:text-dark-text-main leading-none">Overall Sales</span>
          <div className="flex items-baseline gap-2 leading-none">
            <span className="text-theme-green text-xs font-medium flex items-center">
              2.74% <TrendingUp size={14} className="ml-0.5" strokeWidth={2.5} />
            </span>
            <span className="text-xl font-semibold text-gray-800 dark:text-dark-text-title">1,25,875</span>
          </div>
        </div>

        <div className="flex gap-1 h-1.5 w-full">
          <div className="bg-theme-blue w-[25%] rounded-full"></div>
          <div className="bg-theme-magenta w-[20%] rounded-full"></div>
          <div className="bg-theme-hotpink w-[20%] rounded-full"></div>
          <div className="bg-theme-coral w-[15%] rounded-full"></div>
          <div className="bg-theme-purple w-[20%] rounded-full"></div>
        </div>
        
      </div>

      <div className="flex-1 w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-4 pb-4">
        <table className="w-full text-left border-collapse min-w-[250px]">
          <tbody>
            {topSellingData.map((item, index) => (
              <tr 
                key={item.id} 
                className={`border-gray-50 dark:border-dark-border hover:bg-gray-50/50 dark:hover:bg-dark-hover transition-colors ${index !== 0 ? 'border-t' : ''}`}
              >
                
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 shrink-0 rounded-full border-2 bg-transparent ${item.ringColor}`}></span>
                    <span className="text-sm font-medium text-gray-700 dark:text-dark-text-main whitespace-nowrap">{item.name}</span>
                  </div>
                </td>
                
                <td className="py-3 px-3 text-sm text-gray-800 dark:text-dark-text-title font-semibold">
                  {item.value}
                </td>
                
                <td className="py-3 px-3 text-xs font-medium text-gray-400 dark:text-dark-text-main/60 whitespace-nowrap">
                  {item.gross}
                </td>
                <td className="py-3 pl-3 text-right">
                  <span className={`${item.badgeBg} text-white px-2 py-1 rounded flex items-center justify-center gap-0.5 w-max ml-auto text-[10px] sm:text-xs font-medium tracking-wide shrink-0`}>
                    {item.change} 
                    {item.isIncrease ? <TrendingUp size={12} strokeWidth={2.5} /> : <TrendingDown size={12} strokeWidth={2.5} />}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default TopSellingCategories;