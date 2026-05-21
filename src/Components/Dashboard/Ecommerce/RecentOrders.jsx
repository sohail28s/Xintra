import React from 'react';
import {recentOrdersData}from '../../../Data/Dashboard/EcommerceData'


const getStatusStyle = (status) => {
  switch (status) {
    case 'Pending':
      return 'bg-theme-yellow/10 dark:bg-theme-yellow/20 text-theme-yellow';
    case 'Delivered':
      return 'bg-success/10 dark:bg-success/20 text-success';
    case 'Canceled':
      return 'bg-danger/10 dark:bg-danger/20 text-danger';
    default:
      return 'bg-gray-100 dark:bg-dark-border text-gray-600 dark:text-dark-text-main';
  }
};

const RecentOrders = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col font-poppins transition-colors duration-300 w-full h-full">
      
      <div className="flex justify-between items-center p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Recent Orders
        </h6>
        
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All
        </a>
      </div>

      <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-1">
        <table className="w-full text-left border-collapse min-w-[550px]">
          
          <thead>
            <tr className="bg-gray-50/50 dark:bg-dark-hover/0 border-b border-gray-50 dark:border-dark-border">
              <th className="py-3 px-4 lg:px-5 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Order ID</th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Customer</th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Date</th>
              <th className="py-3 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Amount</th>
              <th className="py-3 px-4 lg:pr-5 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Status</th>
            </tr>
          </thead>
          
          <tbody>
            {recentOrdersData.map((row, index) => (
              <tr 
                key={index} 
                className={`hover:bg-gray-50/30 dark:hover:bg-dark-hover/10 transition-colors ${
                  index !== recentOrdersData.length - 1 ? 'border-b border-gray-50 dark:border-dark-border' : ''
                }`}
              >
                
                <td className="py-3 px-4 lg:pl-5 whitespace-nowrap">
                  <a href="#!" className="text-[13px] font-medium text-theme-blue hover:underline">
                    {row.id}
                  </a>
                </td>
                
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={row.avatar} 
                      alt={row.customer} 
                      className="w-8 h-8 rounded-full object-cover shadow-sm bg-gray-100 dark:bg-dark-border"
                   
                      onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${row.customer.replace(' ', '+')}&background=random&color=fff` }}
                    />
                    <span className="text-[13px] font-medium text-gray-700 dark:text-dark-text-main">
                      {row.customer}
                    </span>
                  </div>
                </td>
                
                <td className="py-3 px-4 text-[13px] font-medium text-gray-600 dark:text-dark-text-main whitespace-nowrap">
                  {row.date}
                </td>
                
                <td className="py-3 px-4 text-[13px] font-semibold text-gray-800 dark:text-dark-text-title whitespace-nowrap">
                  {row.amount}
                </td>
                
                <td className="py-3 px-4 lg:pr-5 whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${getStatusStyle(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default RecentOrders;