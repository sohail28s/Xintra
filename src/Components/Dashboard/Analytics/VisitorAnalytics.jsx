import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { RiShareForwardLine} from 'react-icons/ri';
import {series} from "../../../Data/Dashboard/AnalyticsData"
const VisitorAnalytics = () => {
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
      height: 350,
      type: 'line', 
      fontFamily: 'Poppins, sans-serif',
      toolbar: { show: false }
    },
    colors: ['#5c67f7', '#e354d4', '#ffd7e7'],
    stroke: {
      width: [0, 2, 2],
      curve: ['straight', 'smooth', 'stepline'] 
    },
    fill: {
      type: ['solid', 'gradient', 'solid'],
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.3,
        opacityTo: 0.05,
        stops: [0, 100]
      }
    },
    plotOptions: {
      bar: {
        columnWidth: '15%',
        borderRadius: 3,
        borderRadiusApplication: 'end',
      }
    },
    dataLabels: {
      enabled: false 
    },
    markers: {
      // 0 for Columns, 4px for Area (Views), 4px for Line (Followers)
      size: [0, 4, 4], 
      colors: ['#fff'],
      strokeColors: ['#5c67f7', '#e354d4', '#ffd7e7'],
      strokeWidth: 2,
      hover: {
        size: 7, // Makes the marker significantly larger on hover
        sizeOffset: 3
      }
    },
    // ADDED: This state increases brightness/opacity when hovering over a specific series
    states: {
      hover: {
        filter: {
          type: 'lighten',
          value: 0.15,
        }
      },
      active: {
        allowMultipleDataPointsSelection: false,
        filter: {
          type: 'none',
        }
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
      max: 1000,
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
      position: 'top',
      horizontalAlign: 'center',
      offsetY: 0,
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
            return "$" + y.toFixed(0); // Fixed typo here!
          }
          return y;
        }
      }
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm font-poppins flex flex-col h-full w-full transition-colors duration-300 overflow-hidden">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Visitor Analytics
        </h6>
        
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-theme-blue bg-theme-blue/10 dark:bg-theme-blue/20 rounded hover:bg-theme-blue hover:text-white transition-colors cursor-pointer border border-transparent">
          <RiShareForwardLine size={13} strokeWidth={2.5} />
          Export
        </button>
      </div>

      <div className="p-4 pt-2 flex-1 w-full min-h-[350px]">
        <ReactApexChart 
          key={isDark ? 'dark' : 'light'} 
          options={options} 
          series={series} 
          type="line" 
          height={380} 
          width="100%" 
        />
      </div>

    </div>
  );
};

export default VisitorAnalytics;