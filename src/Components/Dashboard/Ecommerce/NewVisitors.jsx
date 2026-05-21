import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { MoreVertical, Users, ArrowUp } from 'lucide-react';

const NewVisitors = () => {
  // Theme state for ApexCharts
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const series = [{
    name: 'New Visitors',
    data: [25, 38, 45, 30, 42, 55, 65, 40, 50, 60, 45, 35, 25, 45, 50, 55, 42, 30, 45, 55, 65, 75, 50, 60, 45, 35, 45, 55, 65, 50]
  }];
  const options = {
    chart: {
      type: 'bar',
      fontFamily: 'Poppins, sans-serif',
      toolbar: { show: false },
      parentHeightOffset: 0,
    },
    colors: ['#5c67f7'], // Primary theme blue
    plotOptions: {
      bar: {
        columnWidth: '40%',
        borderRadius: 2,
        borderRadiusApplication: 'end',
      }
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: Array.from({ length: 30 }, (_, i) => i + 1), // Generates numbers 1 to 30
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: isDark ? '#a3aed1' : '#8c9097',
          fontSize: '11px',
          fontWeight: 500,
        },
        // Only show every 5th label to keep the axis clean on smaller screens
        formatter: function (val) {
          if (val === 1 || val % 5 === 0) return val;
          return '';
        }
      }
    },
    yaxis: {
      show: false, // Hidden to match the minimalist design in the screenshot
    },
    grid: {
      borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#ecf3fb',
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      padding: { top: 0, right: 0, bottom: 0, left: 10 }
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light',
      y: {
        formatter: function (val) {
          return val + " Visitors";
        }
      }
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300 overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          New Visitors
        </h6>
        <button className="text-gray-400 dark:text-dark-text-main hover:text-gray-600 dark:hover:text-white bg-gray-50 dark:bg-dark-input p-1.5 rounded transition-colors cursor-pointer border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Body Area */}
      <div className="p-4 lg:p-5 flex-1 flex flex-col">
        
        {/* Top Stats - Responsive Flexbox */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          
          {/* Left Stat */}
          <div className="flex flex-col gap-1.5">
            <h3 className="text-[26px] font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
              5,642
            </h3>
            <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-gray-500 dark:text-dark-text-main">
              <span className="w-[22px] h-[22px] rounded bg-theme-blue/10 flex items-center justify-center text-theme-blue">
                <Users size={12} strokeWidth={2.5} />
              </span>
              Total New Visitors
            </div>
          </div>

          {/* Right Stat */}
          <div className="flex flex-col gap-1.5 sm:text-right">
            <div className="text-[12.5px] font-medium text-gray-500 dark:text-dark-text-main leading-none">
              Percentage of New Visitors
            </div>
            <div className="text-[12.5px] font-medium text-gray-500 dark:text-dark-text-main flex items-center sm:justify-end leading-none">
              Last 30 Days: Increased By 
              <span className="ml-1.5 font-semibold text-success flex items-center tracking-wide">
                42.5% <ArrowUp size={13} className="ml-0.5" strokeWidth={2.5} />
              </span>
            </div>
          </div>
          
        </div>

        {/* Chart Container */}
        <div className="w-full flex-1 min-h-[220px] -ml-2">
          <ReactApexChart 
            key={isDark ? 'dark' : 'light'} 
            options={options} 
            series={series} 
            type="bar" 
            height={240} 
            width="100%" 
          />
        </div>

      </div>

    </div>
  );
};

export default NewVisitors;