import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { siteReferralsData } from '../../../Data/Dashboard/AnalyticsData';

const SiteReferrals = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const chartOptions = {
    chart: {
      type: 'donut',
      fontFamily: 'Poppins, sans-serif',
    },
    colors: siteReferralsData.map(item => item.color),
    labels: siteReferralsData.map(item => item.source),
    dataLabels: {
      enabled: false, 
    },
    legend: {
      show: false, 
    },
    stroke: {
      show: true,
      
      colors: isDark ? ['#19191c'] : ['#ffffff'], 
      width: 2
    },
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '14px',
              color: isDark ? '#ffffff80' : '#8c9097', 
              fontWeight: 500,
              offsetY: -5
            },
            value: {
              show: true,
              fontSize: '20px',
              color: isDark ? '#ffffffcc' : '#212b37', 
              fontWeight: 600,
              offsetY: 5,
            },
            total: {
              show: true,
              showAlways: true,
              label: 'Total',
              fontSize: '14px',
              color: isDark ? '#ffffff80' : '#8c9097',
              fontWeight: 500,
              formatter: function (w) {
                
                return w.globals.seriesTotals.reduce((a, b) => a + b, 0); 
              }
            }
          }
        }
      }
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light',
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col h-full font-poppins transition-colors duration-300 w-full">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Site Referrals
        </h6>
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All
        </a>
      </div>

      <div className="p-5 flex flex-col md:flex-row items-center gap-6 md:gap-4 flex-1">
        
        <div className="w-full md:w-[45%] flex justify-center shrink-0">
          <ReactApexChart 
            key={isDark ? 'dark' : 'light'} 
            options={chartOptions} 
            series={siteReferralsData.map(item => item.total)} 
            type="donut" 
            height={220} 
          />
        </div>

        <div className="w-full md:w-[55%] overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full text-left border-collapse min-w-[250px]">
            
            <thead>
              <tr className="border-b border-gray-50 dark:border-dark-border">
                <th className="py-2.5 pr-3 font-medium text-xs text-gray-500 dark:text-dark-text-main">Source</th>
                <th className="py-2.5 px-3 font-medium text-xs text-gray-500 dark:text-dark-text-main text-center">Total</th>
                <th className="py-2.5 pl-3 font-medium text-xs text-gray-500 dark:text-dark-text-main text-right">Growth</th>
              </tr>
            </thead>
            
            <tbody>
              {siteReferralsData.map((item, index) => (
                <tr 
                  key={item.id} 
                  className={`hover:bg-gray-50/50 dark:hover:bg-dark-hover transition-colors ${index !== siteReferralsData.length - 1 ? 'border-b border-gray-50 dark:border-dark-border' : ''}`}
                >
                  <td className="py-2.5 pr-3 text-[12.5px] font-medium text-gray-700 dark:text-dark-text-title whitespace-nowrap">
                    {item.source}
                  </td>
                  <td className="py-2.5 px-3 text-[12.5px] font-semibold text-gray-800 dark:text-dark-text-title text-center whitespace-nowrap">
                    {item.total}
                  </td>
                  <td className={`py-2.5 pl-3 text-[12.5px] font-medium text-right whitespace-nowrap ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
                    {item.growth}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
};

export default SiteReferrals;