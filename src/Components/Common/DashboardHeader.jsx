import React, { useState } from 'react';
import { ListFilter} from 'lucide-react';
import { RiShareForwardLine } from 'react-icons/ri';


const DashboardHeader = ({title , page , PageMain} ) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-7 mt-2 font-poppins relative z-0">
      
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-[13px] font-medium leading-[19.5px]">
          <span className="text-theme-blue cursor-pointer hover:underline">{title}</span>
          <span className="text-gray-400 dark:text-dark-text-main/50 text-[10px]">/</span>
          <span className="text-gray-600 dark:text-dark-text-main">{PageMain}</span>
        </div>
        <h1 className="text-[18px] font-medium text-[#212b37] dark:text-dark-text-title m-0 leading-[21.6px]">
          {page}
        </h1>
      </div>

      <div className="flex items-center flex-wrap gap-[8px]">
        

        <button className="flex items-center justify-center gap-1.5 bg-white dark:bg-dark-card border border-[#ecf3fb] dark:border-dark-border text-[#212b37] dark:text-dark-text-title font-medium text-[13.6px] h-[34px] px-3 rounded shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors">
          <ListFilter size={14} strokeWidth={2.5} />
          Filter
        </button>

        <button className="flex items-center justify-center gap-1.5 bg-theme-blue border border-theme-blue text-white font-medium text-[13.6px] h-[34px] px-3 rounded shadow-[0_6px_16px_2px_rgba(0,0,0,0.05)] hover:bg-theme-blue/90 transition-colors">
          <RiShareForwardLine className="text-[15px]" />
          Share
        </button>

      </div>

    </div>
  );
};

export default DashboardHeader;