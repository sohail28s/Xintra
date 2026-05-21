import React from 'react';
import { 
  Clock, 
  UserPlus, 
  Eye, 
  TrendingUp, 
  ChevronDown, 
  UserCheck, 
  DollarSign, 
  ArrowUp, 
  ArrowDown, 
  MoreVertical 
} from 'lucide-react';

export const activityData = [
  { 
    id: 1, 
    title: "Avg. Session Duration", 
    status: "Increased by", 
    percent: "5.2%", 
    value: "2m 35s", 
    isIncrease: true, 
    icon: Clock, 
    colorClass: "text-theme-blue bg-theme-blue/10" 
  },
  { 
    id: 2, 
    title: "New Users", 
    status: "Increased by", 
    percent: "10.3%", 
    value: "5,621", 
    isIncrease: true, 
    icon: UserPlus, 
    colorClass: "text-theme-magenta bg-theme-magenta/10" 
  },
  { 
    id: 3, 
    title: "Page Views", 
    status: "Decreased by", 
    percent: "2.15%", 
    value: "45,890", 
    isIncrease: false, 
    icon: Eye, 
    colorClass: "text-theme-hotpink bg-theme-hotpink/10" 
  },
  { 
    id: 4, 
    title: "Conversion Rate", 
    status: "Increased by", 
    percent: "1.5%", 
    value: "4.8%", 
    isIncrease: true, 
    icon: TrendingUp, 
    colorClass: "text-theme-coral bg-theme-coral/10" 
  },
  { 
    id: 5, 
    title: "Bounce Rate", 
    status: "Decreased by", 
    percent: "3.8%", 
    value: "32.5%", 
    isIncrease: false, 
    icon: ChevronDown, 
    colorClass: "text-theme-purple bg-theme-purple/10" 
  },
  { 
    id: 6, 
    title: "Returning Visitors", 
    status: "Increased by", 
    percent: "7.2%", 
    value: "8,932", 
    isIncrease: true, 
    icon: UserCheck, 
    colorClass: "text-theme-yellow bg-theme-yellow/10" 
  },
  { 
    id: 7, 
    title: "Avg. Order Value", 
    status: "Decreased by", 
    percent: "2.7%", 
    value: "$56.78", 
    isIncrease: false, 
    icon: DollarSign, 
    colorClass: "text-theme-cyan bg-theme-cyan/10" 
  },
];

const ActivityList = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col h-full font-poppins transition-colors duration-300 w-full">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Activity
        </h6>
        
        <button className="text-gray-400 dark:text-dark-text-main hover:text-gray-600 dark:hover:text-white bg-gray-50 dark:bg-dark-input p-1.5 rounded transition-colors cursor-pointer border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover">
          <MoreVertical size={16} />
        </button>
      </div>

    <div className="p-3 flex-1 overflow-y-hidden overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <ul className="m-0 p-0 list-none space-y-5 min-w-max">
          
          {activityData.map((item) => (
            <li key={item.id} className="flex items-center justify-between w-full gap-8">
              
              <div className="flex items-center gap-3.5">
                
                <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${item.colorClass}`}>
                  <item.icon size={18} strokeWidth={2} />
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[13px] font-medium text-gray-800 dark:text-dark-text-title mb-1 leading-none">
                    {item.title}
                  </span>
                  
                  <span className="text-[11px] text-gray-500 dark:text-dark-text-main flex items-center leading-none">
                    {item.status}
                    <span className={`ml-1 font-medium tracking-wide flex items-center ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
                      {item.percent}
                      {item.isIncrease ? (
                        <ArrowUp size={12} className="ml-[1px]" strokeWidth={2.5} />
                      ) : (
                        <ArrowDown size={12} className="ml-[1px]" strokeWidth={2.5} />
                      )}
                    </span>
                  </span>
                </div>

              </div>

              <span className="text-sm font-semibold text-gray-800 dark:text-dark-text-title shrink-0">
                {item.value}
              </span>
              
            </li>
          ))}

        </ul>
      </div>

    </div>
  );
};

export default ActivityList;