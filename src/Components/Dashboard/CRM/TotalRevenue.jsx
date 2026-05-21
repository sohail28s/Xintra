import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { ArrowUp } from 'lucide-react'; 

const TotalRevenue = () => {
 
  const dataPoints = [25, 130, 40, 115, 30, 145, 20, 105, 150, 35, 125, 45, 140, 25, 110, 15, 135, 50, 120, 30, 145, 20, 150];
  
  const dataPointsRevenue = [100, 20, 30, 35, 50, 45, 35, 40, 20, 145, 30, 15, 50, 30, 25, 45, 35, 10, 45, 140, 15, 125, 30];
  const series = [
    {
      name: 'Volume',
      type: 'column',
      data: dataPoints
    },
    {
      name: 'Revenue',
      type: 'area',
      data: dataPointsRevenue
    }
  ];

  const options = {
    chart: {
      type: 'line',
      fontFamily: 'Poppins, sans-serif',
      sparkline: {
        enabled: true, 
      },
      parentHeightOffset: 0,
    },
    colors: ['rgba(255,255,255,0.08)', '#21ce9e'], 
    stroke: {
      width: [0, 2], 
      curve: 'straight',
    },
    plotOptions: {
      bar: {
        columnWidth: '50%',
        borderRadius: 2,
        borderRadiusApplication: 'end',
      }
    },
    fill: {
      type: ['solid', 'gradient'],
      opacity: [1, 1],
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.35,
        opacityTo: 0.0, 
        stops: [0, 100]
      }
    },
    tooltip: {
      theme: 'dark',
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      marker: {
        show: false
      }
    }
  };

  return (
    <div className="bg-theme-blue rounded-xl shadow-sm flex flex-col justify-between overflow-hidden relative w-full h-full min-h-[220px] font-poppins">
      
      <div className="p-3 flex justify-between items-start z-10 relative">
        
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white m-0 leading-none">
            Total Revenue
          </span>
          
          <h4 className="text-xl sm:text-2xl font-normal text-white mt-2 mb-1 leading-none tracking-tight">
            $578,784
          </h4>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/80 font-medium leading-none">
              Increased By
            </span>
            
            <span className="bg-theme-magenta text-white text-[11px] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-medium tracking-wide shadow-sm">
              7.66% <ArrowUp size={12} strokeWidth={2.5} />
            </span>
          </div>
        </div>

        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shadow-sm shrink-0 backdrop-blur-sm">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 256 256" 
            fill="currentColor" 
            className="w-6 h-6 text-white"
          >
            <path d="M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z"></path>
          </svg>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 w-full h-[110px]
       z-0">
        <ReactApexChart 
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

export default TotalRevenue;