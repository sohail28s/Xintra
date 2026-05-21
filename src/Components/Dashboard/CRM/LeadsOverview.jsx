import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { ChevronDown } from 'lucide-react';

const LeadsOverview = () => {
  
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  
  
  
  
  const series = [
    {
      name: 'Hot Leads',
      data: [90, 20, 90, 20, 90, 20] 
    },
    {
      name: 'Warm Leads',
      data: [20, 90, 20, 90, 20, 90] 
    },
    {
      name: 'Cold Leads',
      data: [55, 35, 55, 35, 55, 35] 
    },
    {
      name: 'Qualified',
      data: [35, 55, 35, 55, 35, 55] 
    }
  ];

  
  
  
  const options = {
    chart: {
      type: 'radar',
      fontFamily: 'Poppins, sans-serif',
      toolbar: { show: false },
      parentHeightOffset: 0,
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
      }
    },
    
    colors: ['#5c67f7', '#e354d4', '#ff8e6f', '#ff5d9f'],
    fill: {
      opacity: 0.5,
    },
    stroke: {
      width: 0, 
      colors: ['#5c67f7', '#e354d4', '#ff8e6f', '#ff5d9f']
    },
    markers: {
      size: 0, 
      hover: {
        size: 0 
      }
    },
    
    tooltip: {
      enabled: false,
    },
    states: {
      hover: { filter: { type: 'none' } },
      active: { filter: { type: 'none' } },
    },
    xaxis: {
      categories: ['2018', '2019', '2020', '2021', '2022', '2023'],
      labels: {
        style: {
          colors: isDark ? '#ffffff80' : '#6b7280',
          fontSize: '12px',
          fontFamily: 'Poppins, sans-serif',
        }
      }
    },
    yaxis: {
      show: true,
      tickAmount: 5,
      min: 0,
      max: 100,
      labels: {
        style: {
          colors: isDark ? '#ffffff80' : '#6b7280',
          fontSize: '11px',
          fontFamily: 'Poppins, sans-serif',
        }
      }
    },
    plotOptions: {
      radar: {
        size: 100,
        polygons: {
          
          strokeColors: isDark ? 'rgba(255,255,255,0.05)' : '#e5e7eb',
          connectorColors: isDark ? 'rgba(255,255,255,0.05)' : '#e5e7eb',
          fill: {
            colors: ['transparent']
          }
        }
      }
    },
    legend: {
      show: true,
      position: 'bottom',
      horizontalAlign: 'center',
      itemMargin: {
        horizontal: 10,
        vertical: 5
      },
      markers: {
        radius: 12, 
        width: 10,
        height: 10,
      },
      labels: {
        colors: isDark ? '#ffffffcc' : '#4b5563'
      }
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl shadow-sm flex flex-col font-poppins w-full h-full min-h-[400px] transition-colors duration-300">
      
      <div className="flex justify-between items-center p-3 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-[16px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Leads Overview
        </h6>
        
        <button className="flex items-center gap-1.5  text-[12.5px] font-medium text-white bg-theme-blue px-3 py-1.5 rounded-md hover:bg-blue-600 transition-colors shadow-sm">
          Yearly <ChevronDown size={14} strokeWidth={2.5} />
        </button>
      </div>

      <div className="flex-1 w-full p-4 flex items-center justify-center min-h-[300px]">
        <div className="w-full max-w-[350px]">
          <ReactApexChart 
            key={isDark ? 'dark' : 'light'} 
            options={options} 
            series={series} 
            type="radar" 
            height={320} 
            width="100%" 
          />
        </div>
      </div>

    </div>
  );
};

export default LeadsOverview;