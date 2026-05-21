import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Users, TrendingUp, DollarSign, ThumbsUp, ArrowUp, ArrowDown } from 'lucide-react';

// --------------------------------------------------------
// STATIC DATA
// --------------------------------------------------------
export const analyticsStatCardsData = [
  {
    id: 1,
    title: "Total Followers",
    value: "13,124",
    isIncrease: true,
    percentage: "2.62%",
    Icon: Users,
    color: "#5c67f7", 
    bgColorClass: "bg-theme-blue",
    chartData: [1, 20, 15, 35, 30, 25, 55 , 45, 65],
  },
  {
    id: 2,
    title: "Session Rate",
    value: "11,287",
    isIncrease: true,
    percentage: "0.56%",
    Icon: TrendingUp,
    color: "#e354d4", 
    bgColorClass: "bg-theme-magenta",
    chartData: [1, 20, 15, 35, 30, 25, 55 , 45, 65],
  },
  {
    id: 3,
    title: "Conversion Rate",
    value: "17,658",
    isIncrease: false,
    percentage: "3.76%",
    Icon: DollarSign,
    color: "#ff5d9f", 
    bgColorClass: "bg-theme-hotpink",
   chartData: [1, 20, 15, 35, 30, 25, 55 , 45, 65],
  },
  {
    id: 4,
    title: "Total Review",
    value: "5,124",
    isIncrease: true,
    percentage: "2.57%",
    Icon: ThumbsUp,
    color: "#ff8e6f", 
    bgColorClass: "bg-theme-coral",
    chartData: [1, 20, 15, 35, 30, 25, 55 , 45, 65],
  }
];

// --------------------------------------------------------
// COMPONENT
// --------------------------------------------------------
const AnalyticsStatCards = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const getChartOptions = (color) => ({
    chart: {
      type: 'area',
      sparkline: { enabled: true },
      fontFamily: 'Poppins, sans-serif',
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.8, 
        opacityTo: 0.4,
        stops: [0, 100],
      }
    },
    colors: [color],
    tooltip: {
      fixed: { enabled: false },
      theme: isDark ? 'dark' : 'light',
      x: { show: false }, 
      y: {
        title: { 
          formatter: () => '' 
        } 
      },
      marker: { show: false } 
    }
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 font-poppins">
      
      {analyticsStatCardsData.map((item) => (
        <div 
          key={item.id} 
          className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg pt-4 pl-4  pb-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between min-h-[160px] overflow-hidden"
        >
          
          {/* TOP ROW: Icon & Title */}
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white ${item.bgColorClass} shadow-sm`}>
              <item.Icon size={20} strokeWidth={2.5} />
            </div>
            <span className="text-sm font-medium text-gray-500 dark:text-dark-text-main text-right pr-5 pt-1">
              {item.title}
            </span>
          </div>

          <div className="flex justify-between items-end relative z-10 mt-auto">
            
            <div className="flex flex-col pb-1">
              <h4 className="text-[22px] font-semibold text-gray-800 dark:text-dark-text-title leading-none mb-2">
                {item.value}
              </h4>
              
              <div className="flex flex-col text-[11px] text-gray-500 dark:text-dark-text-main gap-1">
                <span>{item.isIncrease ? 'Increased By' : 'Decreased By'}</span>
                <span className={`flex items-center font-medium tracking-wide ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
                  {item.percentage}
                  {item.isIncrease ? (
                    <ArrowUp size={14} className="ml-0.5" strokeWidth={2.5} />
                  ) : (
                    <ArrowDown size={14} className="ml-0.5" strokeWidth={2.5} />
                  )}
                </span>
              </div>
            </div>
            <div className="w-[120px] h-[80px] mr-0 -mb-6 shrink-0 cursor-pointer">
              <ReactApexChart 
                key={isDark ? 'dark' : 'light'} 
                options={getChartOptions(item.color)} 
                series={[{ data: item.chartData }]} 
                type="area" 
                height={80} 
                width="100%" 
               
              />
            </div>

          </div>

        </div>
      ))}

    </div>
  );
};

export default AnalyticsStatCards;