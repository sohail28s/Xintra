import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';

const SalesReport = () => {
  // Theme state for ApexCharts
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  // State for the active time filter
  const [timeFilter, setTimeFilter] = useState('Weekly');

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // --------------------------------------------------------
  // CHART DATA: 3 Types (Column, Area, Dashed Line)
  // --------------------------------------------------------
  const series = [
    {
      name: 'Expense',
      type: 'column', 
      data: [25, 45, 35, 75, 55, 65, 45, 80, 55, 85, 45, 85]
    },
    {
      name: 'Profit',
      type: 'area', 
      data: [85, 65, 75, 45, 85, 40, 65, 45, 45, 70, 55, 95]
    },
    {
      name: 'Sales',
      type: 'line', 
      data: [45, 30, 55, 25, 65, 35, 50, 30, 30, 55, 40, 75]
    }
  ];

  // --------------------------------------------------------
  // CHART OPTIONS
  // --------------------------------------------------------
  const options = {
    chart: {
      height: 350,
      type: 'line', // Base type must be 'line' for mixed charts
      fontFamily: 'Poppins, sans-serif',
      toolbar: { show: false }
    },
    // Colors: Blue (Expense), Magenta (Profit), Slate/Gray (Sales)
    colors: ['#5c67f7', '#e354d4', '#8c9097'],
    stroke: {
      // 0 width for column, 2px for area, 2px for line
      width: [0, 2, 2],
      curve: 'smooth',
      // The 3rd value (5) makes the Sales line dashed!
      dashArray: [0, 0, 5] 
    },
    fill: {
      // Solid for column, Gradient for area, Solid for line
      type: ['solid', 'gradient', 'solid'],
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.05,
        stops: [0, 100]
      }
    },
    plotOptions: {
      bar: {
        columnWidth: '15%',
        borderRadius: 2,
        borderRadiusApplication: 'end',
      }
    },
    dataLabels: {
      enabled: false 
    },
    markers: {
      // Show markers ONLY on the dashed Sales line (index 2)
      size: [0, 0, 4], 
      colors: ['#fff'],
      strokeColors: ['#5c67f7', '#e354d4', '#8c9097'],
      strokeWidth: 2,
      hover: {
        size: 6
      }
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: isDark ? '#a3aed1' : '#8c9097',
          fontSize: '11px',
          fontWeight: 500,
        }
      }
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 5,
      labels: {
        formatter: (val) => {
          return val === 0 ? "$0" : "$" + val; 
        },
        style: {
          colors: isDark ? '#a3aed1' : '#8c9097',
          fontSize: '11px',
          fontWeight: 500,
        }
      }
    },
    grid: {
      borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#ecf3fb',
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
      offsetY: 8,
      labels: {
        colors: isDark ? '#ffffffcc' : '#8c9097'
      },
      markers: {
        width: 8,
        height: 8,
        radius: 12,
      }
    },
    tooltip: {
      shared: true,
      intersect: false,
      theme: isDark ? 'dark' : 'light',
      y: {
        formatter: function (y) {
          if (typeof y !== "undefined") {
            return "$" + y.toFixed(0);
          }
          return y;
        }
      }
    }
  };

  // Helper for filter button styling
  const getFilterBtnClass = (filterName) => {
    const baseClass = "px-3 py-1.5 text-[11px] font-medium rounded transition-colors cursor-pointer ";
    if (timeFilter === filterName) {
      return baseClass + "bg-theme-blue text-white shadow-sm";
    }
    return baseClass + "text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input hover:bg-gray-100 dark:hover:bg-dark-hover";
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300 overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Sales Report
        </h6>
        
        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border p-1 rounded-md shadow-sm">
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

      {/* Chart Container */}
      <div className="p-4 flex-1 w-full min-h-[350px]">
        <ReactApexChart 
          key={isDark ? 'dark' : 'light'} 
          options={options} 
          series={series} 
          type="line" 
          height={350} 
          width="100%" 
        />
      </div>

    </div>
  );
};

export default SalesReport;