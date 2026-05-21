import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ChevronRight } from 'lucide-react';

const TotalOrders = () => {
  // Track dark mode live for the ApexCharts track background
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const options = {
    chart: {
      type: 'radialBar',
      fontFamily: 'Poppins, sans-serif',
      sparkline: {
        enabled: true, // Removes all extra padding and margins
      }
    },
    colors: ['#5c67f7'], // theme-blue to match the primary UI color
    plotOptions: {
      radialBar: {
        hollow: {
          size: '60%', // Controls the thickness of the donut
        },
        track: {
          background: isDark ? 'rgba(255,255,255,0.05)' : '#ecf3fb',
          strokeWidth: '100%',
          margin: 0, 
        },
        dataLabels: {
          show: false, // Hides the percentage text from the center of the circle
        }
      }
    },
    stroke: {
      lineCap: 'round' // Gives the progress bar nice rounded edges
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300 overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Total Orders
        </h6>
        
        {/* View All Text Link */}
        <a 
          href="#!" 
          className="flex items-center gap-0.5 text-xs font-medium text-gray-500 dark:text-dark-text-main hover:text-theme-blue dark:hover:text-theme-blue transition-colors cursor-pointer"
        >
          View All <ChevronRight size={14} strokeWidth={2} />
        </a>
      </div>

      {/* Body Area */}
      <div className="p-5 flex justify-between items-center flex-1 gap-4">
        
        {/* Left Side: Stats Text */}
        <div className="flex flex-col">
          
          {/* Main Stat */}
          <div className="mb-4">
            <span className="block text-[13px] font-medium text-gray-500 dark:text-dark-text-main mb-1.5 leading-none">
              Total Orders
            </span>
            <h4 className="text-[24px] font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
              12,500
            </h4>
          </div>

          {/* Sub Stat */}
          <div>
            <span className="block text-[12px] font-medium text-gray-500 dark:text-dark-text-main mb-1.5 leading-none">
              Overall Growth from Last Year
            </span>
            <h5 className="text-[14px] font-semibold text-success m-0 leading-none">
              +15%
            </h5>
          </div>

        </div>

        {/* Right Side: Radial Bar Chart */}
        <div className="w-[100px] h-[100px] shrink-0 flex items-center justify-center -mr-2">
          <ReactApexChart 
            key={isDark ? 'dark' : 'light'} 
            options={options} 
            series={[75]} // Change this number to fill the bar more or less (0-100)
            type="radialBar" 
            height={130} 
            width={130} 
          />
        </div>

      </div>

    </div>
  );
};

export default TotalOrders;