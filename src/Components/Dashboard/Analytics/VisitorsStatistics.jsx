import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { visitorsStatisticsData } from '../../../Data/Dashboard/AnalyticsData'; 



const VisitorsStatistics = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col font-poppins transition-colors duration-300 w-full mb-6">
      
      <div className="flex justify-between items-center p-4 lg:px-6 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Visitors Statistics
        </h6>
        <div className="relative z-20">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
            className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-dark-text-main bg-transparent hover:bg-gray-50 dark:hover:bg-dark-hover px-2 py-1.5 rounded transition-colors cursor-pointer"
          >
            Sort By <ChevronDown size={14} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-8 right-0 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border shadow-md rounded-md w-32 py-2">
              <ul className="flex flex-col m-0 list-none px-0 text-[13px]">
                <li className="px-4 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer text-gray-700 dark:text-dark-text-main transition-colors">New</li>
                <li className="px-4 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer text-gray-700 dark:text-dark-text-main transition-colors">Popular</li>
                <li className="px-4 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer text-gray-700 dark:text-dark-text-main transition-colors">Relevant</li>
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <table className="w-full text-left border-collapse min-w-[900px]">
          
          <thead>
            <tr className="bg-gray-50/50 dark:bg-dark-hover/50">
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 lg:px-6 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Total Visitors</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Sessions Duration</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">New Visitors</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Returning Visitors</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Bounce Rate</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Conversion Rate</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Average Session Duration</th>
              <th className="border border-gray-100 dark:border-dark-border py-3.5 px-4 lg:pr-6 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Top Referral Sources</th>
            </tr>
          </thead>
          
          <tbody>
            {visitorsStatisticsData.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/30 dark:hover:bg-dark-hover/30 transition-colors">
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 lg:pl-6 text-[13px] font-medium whitespace-nowrap transition-colors ${row.total.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.total.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${row.session.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.session.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${row.newVis.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.newVis.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${row.retVis.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.retVis.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${row.bounce.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.bounce.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${row.conv.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.conv.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${row.avgSession.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.avgSession.val}
                </td>
                
                <td className={`border border-gray-100 dark:border-dark-border py-3 px-4 lg:pr-6 text-[13px] font-medium whitespace-nowrap transition-colors ${row.source.hl || 'text-gray-700 dark:text-dark-text-main'}`}>
                  {row.source.val}
                </td>
                
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 lg:px-6 border-t border-gray-50 dark:border-dark-border">
        
        <div className="text-[12.5px] font-medium text-gray-500 dark:text-dark-text-main flex items-center gap-1.5 cursor-pointer hover:text-gray-800 dark:hover:text-white transition-colors">
          Showing 5 Entries <ArrowRight size={14} />
        </div>
        
        <div className="flex items-center gap-1">
          <button className="px-2.5 py-1 text-xs font-medium text-gray-500 dark:text-dark-text-main hover:bg-gray-50 dark:hover:bg-dark-hover rounded transition-colors cursor-pointer">
            Previous
          </button>
          
          <button className="w-7 h-7 flex items-center justify-center text-xs font-medium bg-theme-blue text-white rounded shadow-sm cursor-pointer">
            1
          </button>
          
          <button className="w-7 h-7 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-dark-text-main hover:bg-gray-50 dark:hover:bg-dark-hover rounded transition-colors cursor-pointer">
            2
          </button>
          
          <button className="px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-dark-text-main hover:bg-gray-50 dark:hover:bg-dark-hover rounded transition-colors cursor-pointer">
            next
          </button>
        </div>

      </div>

    </div>
  );
};

export default VisitorsStatistics;