import React from 'react';
import { ChevronRight } from 'lucide-react';
import {trafficSourcesData} from  "../../../Data/Dashboard/EcommerceData"

const EcommerceTrafficSources = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Traffic Sources
        </h6>
        
        <a 
          href="#!" 
          className="flex items-center gap-0.5 text-xs font-medium text-gray-500 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-theme-blue transition-colors cursor-pointer"
        >
          View All <ChevronRight size={14} strokeWidth={2} />
        </a>
      </div>

      {/* Table Container - Mobile Horizontal Scroll */}
      <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-1">
        <table className="w-full text-left border-collapse min-w-[400px]">
          
          {/* Table Head */}
          <thead>
            <tr className="bg-gray-50/50 dark:bg-dark-hover/0 border-b border-gray-50 dark:border-dark-border">
              <th className="py-3 px-4 lg:px-5 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Browser</th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap w-[40%]">Traffic</th>
              <th className="py-3 px-4 lg:pr-5 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap text-right">Sessions</th>
            </tr>
          </thead>
          
          {/* Table Body */}
          <tbody>
            {trafficSourcesData.map((row, index) => {
              const IconComponent = row.icon;

              return (
                <tr 
                  key={row.id} 
                  className={`hover:bg-gray-50/10 dark:hover:bg-dark-hover/10 transition-colors ${
                    index !== trafficSourcesData.length - 1 ? 'border-b border-gray-50 dark:border-dark-border' : ''
                  }`}
                >
                  
                  {/* Browser (Icon + Name) */}
                  <td className="py-3.5 px-4 lg:pl-5 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 shrink-0 rounded-md flex items-center justify-center shadow-sm ${row.iconColor}`}>
                        {IconComponent && <IconComponent size={16} strokeWidth={2.5} />}
                      </div>
                      <span className="text-[13px] font-medium text-gray-700 dark:text-dark-text-main">
                        {row.browser}
                      </span>
                    </div>
                  </td>
                  
                  {/* Traffic Progress Bar (Animated) */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="w-full h-1.5 bg-gray-100 dark:bg-dark-border rounded-full overflow-hidden flex">
                      <div 
                        // HERE is your requested animated-stripes class!
                        className={`h-full rounded-full animated-stripes transition-all duration-700 ease-in-out ${row.barColor}`} 
                        style={{ width: row.traffic }}
                      ></div>
                    </div>
                  </td>
                  
                  {/* Sessions */}
                  <td className="py-3.5 px-4 lg:pr-5 text-[13px] font-semibold text-gray-800 dark:text-dark-text-title whitespace-nowrap text-right">
                    {row.sessions}
                  </td>
                  
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default EcommerceTrafficSources;