import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { salesPerformanceData } from '../../../Data/Dashboard/CRM';



const SalesPerformance = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl shadow-sm flex flex-col font-poppins w-full h-full transition-colors duration-300">
      
      <div className="flex justify-between items-center p-3 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-[16px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Sales Performance
        </h6>
        
        <button className="flex items-center gap-1.5 text-[12.5px] font-medium text-gray-600 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border px-3 py-1.5 rounded-md transition-colors">
          Today <ChevronDown size={14} />
        </button>
      </div>

      <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-1">
        <table className="w-full text-left border-collapse min-w-[500px]">
          
          <thead>
            <tr className=" border-b border-gray-50 dark:border-dark-border">
              <th className="py-3 px-4 font-medium text-[12.5px]  dark:text-dark-text-main whitespace-nowrap w-16">
                S.No.
              </th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">
                Representative
              </th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap text-center">
                Deals Closed
              </th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap text-center">
                Leads
              </th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap text-right">
                Rate (%)
              </th>
            </tr>
          </thead>
          
          <tbody>
            {salesPerformanceData.map((row, index) => (
              <tr 
                key={row.id} 
                className={` ${
                  index !== salesPerformanceData.length - 1 ? 'border-b border-gray-50 dark:border-dark-border' : ''
                }`}
              >
                
                <td className="py-2.5 px-4 whitespace-nowrap">
                  <span className="text-[13px] font-medium text-gray-600 dark:text-dark-text-main">
                    {row.id}
                  </span>
                </td>
                
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 shrink-0 rounded-full overflow-hidden bg-gray-100 dark:bg-dark-input border border-gray-200 dark:border-dark-border">
                      <img 
                        src={row.avatar} 
                        alt={row.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=User' }}
                      />
                    </div>
                    <a href="#!" className="text-[13.5px] font-medium text-gray-800 dark:text-dark-text-title hover:text-theme-blue dark:hover:text-theme-blue transition-colors no-underline hover:no-underline">
                      {row.name}
                    </a>
                  </div>
                </td>
                
                <td className="py-3 px-4 text-[13px] font-medium text-gray-600 dark:text-dark-text-main whitespace-nowrap text-center">
                  {row.deals}
                </td>
                
                <td className="py-3 px-4 text-[13px] font-medium text-gray-600 dark:text-dark-text-main whitespace-nowrap text-center">
                  {row.leads}
                </td>

                <td className="py-3 px-5 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="text-[13.5px] font-semibold text-gray-800 dark:text-dark-text-title">
                      {row.rate}
                    </span>
                    
                    <span className={`w-5 h-5  flex items-center justify-center shrink-0  ${
                      row.isIncrease 
                        ? ' text-success' 
                        : ' text-danger'
                    }`}>
                      {row.isIncrease ? (
                        <ChevronUp size={14} strokeWidth={3} />
                      ) : (
                        <ChevronDown size={14} strokeWidth={3} />
                      )}
                    </span>
                  </div>
                </td>
                
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default SalesPerformance;