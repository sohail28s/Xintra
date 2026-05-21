import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';

const SalesOverview = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  const [timeFilter, setTimeFilter] = useState('Today');

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const series = [
    {
      name: 'Total Income',
      type: 'area', 
      data: [100, 210, 180, 454, 454, 230, 200, 656, 656, 350, 350, 210]
    },
    {
      name: 'Total Revenue',
      type: 'area', 
      data: [200, 530, 110, 130, 480, 520, 780, 435, 475, 738, 454, 480]
    },
    {
      name: 'Average Profit',
      type: 'line', 
      data: [740, 590, 320, 730, 340, 580, 890, 654, 410, 638, 230, 675]
    }
  ];

  const options = {
    chart: {
      type: 'line',
      fontFamily: 'Poppins, sans-serif',
      toolbar: { show: false },
      parentHeightOffset: 0,
    },
    colors: ['#5c67f7', '#e354d4', '#ff5d9f'], 
    stroke: {
      width: [2, 2, 2], 
      curve: 'smooth',
      dashArray: [0, 0, 5], 
    },
    fill: {
      type: ['gradient', 'gradient', 'solid'], 
      opacity: [0.40, 0.40, 1], 
      gradient: {
        shadeIntensity: 1,
        inverseColors: false,
        opacityFrom: 0.50,
        opacityTo: 0.40,
        stops: [0, 100]
      }
    },
    markers: {
      size: 0, 
      strokeWidth: 2,
      hover: { 
        size: 6 
      }
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: isDark ? '#ffffff80' : '#6b7280', 
          fontSize: '11.5px',
          fontWeight: 500,
        }
      }
    },
    yaxis: {
      min: 0,
      max: 1000,
      tickAmount: 5,
      labels: {
        style: {
          colors: isDark ? '#ffffff80' : '#6b7280',
          fontSize: '11.5px',
          fontWeight: 500,
        }
      }
    },
    grid: {
      borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6',
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    legend: {
      position: 'top', 
      horizontalAlign: 'center',
      offsetY: 0, 
      markers: {
        width: 8,
        height: 8,
        radius: 12,
      },
      labels: {
        colors: isDark ? '#ffffffcc' : '#4b5563' 
      }
    },
    tooltip: {
      shared: true,
      intersect: false,
      theme: isDark ? 'dark' : 'light',
    }
  };

  const getFilterBtnClass = (filterName) => {
    const isActive = timeFilter === filterName;
    return `px-2.5 py-1 text-[12px] font-medium rounded transition-all cursor-pointer border ${
      isActive 
        ? 'border-gray-800 text-gray-800 dark:border-white/30 dark:text-dark-text-title bg-gray-50/50 dark:bg-white/5' 
        : 'border-transparent text-gray-500 dark:text-dark-text-main hover:text-gray-800 dark:hover:text-dark-text-title hover:bg-gray-50 dark:hover:bg-dark-hover'
    }`;
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl shadow-sm flex flex-col h-full w-full font-poppins p-4 sm:p-5 transition-colors duration-300">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5 shrink-0">
        
        <h6 className="text-[16px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Sales Overview
        </h6>
        
        <div className="flex items-center gap-1">
          <button onClick={() => setTimeFilter('Today')} className={getFilterBtnClass('Today')}>
            Today
          </button>
          <button onClick={() => setTimeFilter('Weekly')} className={getFilterBtnClass('Weekly')}>
            Weekly
          </button>
          <button onClick={() => setTimeFilter('Yearly')} className={getFilterBtnClass('Yearly')}>
            Yearly
          </button>
        </div>

      </div>

      <div className="flex-1 w-full min-h-[280px]">
        <ReactApexChart 
          key={isDark ? 'dark' : 'light'} 
          options={options} 
          series={series} 
          type="line" 
          height="100%" 
          width="100%" 
        />
      </div>

    </div>
  );
};

export default SalesOverview;