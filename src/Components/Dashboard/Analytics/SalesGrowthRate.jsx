import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ArrowUp, MoreVertical, TrendingUp } from 'lucide-react';
import { seriesSalesGrowth } from '../../../Data/Dashboard/AnalyticsData';

const SalesGrowthRate = () => {
  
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
      type: 'line',
      fontFamily: 'Poppins, sans-serif',
      zoom: {
        enabled: true, 
        type: 'x',
      },
      toolbar: {
        show: false, 
        autoSelected: 'zoom', 
      }
    },
    colors: ['#e354d4', '#5c67f7'], 
    stroke: {
      width: 2,
      curve: 'straight', 
      dashArray: [0, 0]
    },
    markers: {
      size: 4,
      colors: ['#fff'],
      strokeColors: ['#e354d4', '#5c67f7'],
      strokeWidth: 2,
      hover: {
        size: 6
      }
    },
    xaxis: {
      categories: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: isDark ? '#a3aed1' : '#8c9097',
          fontSize: '11px',
          fontWeight: 500,
        }
      },
      crosshairs: {
        show: true,
        stroke: {
          color: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          width: 1,
          dashArray: 3
        }
      }
    },
    yaxis: {
      
      labels: { show: false },
      min: 0,
      max: 100,
    },
    grid: {
      borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#ecf3fb',
      strokeDashArray: 3,
      xaxis: { lines: { show: true } }, 
      yaxis: { lines: { show: true } }, 
      padding: {
        left: -15, 
        right: 0
      }
    },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
      offsetY: 8,
      markers: {
        width: 8,
        height: 8,
        radius: 12,
      },
      labels: {
        colors: isDark ? '#ffffffcc' : '#8c9097'
      }
    },
    tooltip: {
      shared: true,
      intersect: false,
      theme: isDark ? 'dark' : 'light',
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col h-full font-poppins transition-colors duration-300 w-full overflow-hidden">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Sales Growth Rate
        </h6>
        
        <button className="text-gray-400 dark:text-dark-text-main hover:text-gray-600 dark:hover:text-white bg-gray-50 dark:bg-dark-input p-1.5 rounded transition-colors cursor-pointer border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover">
          <MoreVertical size={16} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        
        <div className="flex justify-between items-start mb-2">
          
          <div className="flex flex-col">
            <span className="text-[12.5px] text-gray-500 dark:text-dark-text-main mb-1.5 leading-none">
              Comparison: 2024 vs. 2023
            </span>
            <div className="flex items-center gap-1.5 text-[12.5px] text-gray-500 dark:text-dark-text-main mb-2.5 leading-none">
              Increased By 
              <span className="text-success font-medium flex items-center tracking-wide">
                2.62% <ArrowUp size={13} className="ml-[1px]" strokeWidth={2.5} />
              </span>
            </div>
            <h4 className="text-[26px] font-semibold text-gray-800 dark:text-dark-text-title m-0 leading-none">
              20%
            </h4>
          </div>
          
          <div className="w-10 h-10 shrink-0 rounded-full bg-theme-blue flex items-center justify-center text-white shadow-sm mt-1">
            <TrendingUp size={20} strokeWidth={2} />
          </div>

        </div>

        <div className="w-full min-h-[220px] flex-1 mt-2 relative z-10">
          <ReactApexChart 
            key={isDark ? 'dark' : 'light'} 
            options={options} 
            series={seriesSalesGrowth} 
            type="line" 
            height={260} 
            width="100%" 
          />
        </div>

      </div>

    </div>
  );
};

export default SalesGrowthRate;