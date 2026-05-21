import React from 'react';
import { Search, ChevronDown, Eye, Edit, Trash2 } from 'lucide-react';
import { newlyAddedProductsData } from "../../../Data/Dashboard/EcommerceData";

const getStatusBadge = (status) => {
  if (status === 'Published') {
    return 'bg-success/10 dark:bg-success/20 text-success';
  }
  if (status === 'Pending') {
    return 'bg-theme-yellow/10 dark:bg-theme-yellow/20 text-theme-yellow';
  }
  if (status === 'Saved as Draft') {
    return 'bg-blue-100 dark:bg-dark-hover text-gray-600 dark:text-gray-300';
  }
  return 'bg-blue-100 dark:bg-dark-hover text-gray-600 dark:text-gray-300';
};

const NewlyAddedProducts = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg shadow-sm flex flex-col font-poppins w-full h-full">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 lg:px-5 border-b border-gray-50 dark:border-dark-border shrink-0">
        
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none shrink-0">
          Newly Added Products
        </h6>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-[200px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-dark-text-main">
              <Search size={14} />
            </span>
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border text-[13px] text-gray-700 dark:text-gray-200 rounded-md pl-8 pr-3 py-1.5 focus:outline-none focus:border-theme-blue dark:focus:border-theme-blue placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
          </div>

          <button className="flex items-center gap-1.5 text-[12.5px] font-medium text-gray-600 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border px-3 py-1.5 rounded-md shrink-0">
            Sort By <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-1">
        <table className="w-full text-left border-collapse min-w-[900px]">
          
          <thead>
            <tr className="bg-gray-50/50 dark:bg-dark-hover/0 border-b border-gray-50 dark:border-dark-border">
              <th className="py-3.5 px-4 lg:px-5 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Product Id</th>
              <th className="py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Product Name</th>
              <th className="py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Category</th>
              <th className="py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">% Discount</th>
              <th className="py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Price</th>
              <th className="py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Status</th>
              <th className="py-3.5 px-4 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap">Added Date</th>
              <th className="py-3.5 px-4 lg:pr-5 font-medium text-[12.5px] text-gray-500 dark:text-dark-text-main whitespace-nowrap text-right">Actions</th>
            </tr>
          </thead>
          
          <tbody>
            {newlyAddedProductsData.map((row, index) => (
              <tr 
                key={index} 
                className={index !== newlyAddedProductsData.length - 1 ? 'border-b border-gray-50 dark:border-dark-border' : ''}
              >
                
                {/* Product ID - Removed Background Badge and Hover */}
                <td className="py-3 px-4 lg:pl-5 whitespace-nowrap">
                  <span className="text-[13px] font-medium text-theme-blue">
                    {row.id}
                  </span>
                </td>
                
                {/* Product Name */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 shrink-0 bg-gray-50 dark:bg-dark-input rounded border border-gray-100 dark:border-dark-border flex items-center justify-center p-1">
                      <img 
                        src={row.image} 
                        alt={row.name} 
                        className="w-full h-full object-contain"
                        onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=Img' }}
                      />
                    </div>
                    <span className="text-[13px] font-medium text-gray-700 dark:text-dark-text-main">
                      {row.name}
                    </span>
                  </div>
                </td>
                
                {/* Category - Removed Background Badge */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span className="text-[13px] font-medium text-gray-600 dark:text-dark-text-main">
                    {row.category}
                  </span>
                </td>
                
                {/* Discount - Removed Background Badge */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span className="text-[13px] font-medium text-gray-600 dark:text-dark-text-main">
                    {row.discount}
                  </span>
                </td>

                {/* Price */}
                <td className="py-3 px-4 text-[13px] font-semibold text-gray-800 dark:text-dark-text-title whitespace-nowrap">
                  {row.price}
                </td>
                
                {/* Status Badge */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${getStatusBadge(row.status)}`}>
                    {row.status}
                  </span>
                </td>

                {/* Date - Removed Background Badge */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span className="text-[13px] font-medium text-gray-600 dark:text-dark-text-main">
                    {row.date}
                  </span>
                </td>
                
                {/* Actions (View, Edit, Delete) - Removed Hovers */}
                <td className="py-3 px-4 lg:pr-5 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    
                    <a href="#!" className="w-7 h-7 flex items-center justify-center rounded bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border text-theme-blue">
                      <Eye size={13} strokeWidth={2.5} />
                    </a>
                    
                    <a href="#!" className="w-7 h-7 flex items-center justify-center rounded bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border text-success">
                      <Edit size={13} strokeWidth={2.5} />
                    </a>
                    
                    <a href="#!" className="w-7 h-7 flex items-center justify-center rounded bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border text-danger">
                      <Trash2 size={13} strokeWidth={2.5} />
                    </a>

                  </div>
                </td>
                
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 lg:px-5 border-t border-gray-50 dark:border-dark-border">
        <div className="text-[12.5px] font-medium text-gray-500 dark:text-dark-text-main">
          Showing 1 to 5 of 12 entries
        </div>
        <div className="flex items-center gap-1">
          <button className="px-2.5 py-1.5 text-[12px] font-medium text-gray-500 dark:text-dark-text-main rounded border border-transparent">
            Prev
          </button>
          <button className="w-7 h-7 flex items-center justify-center text-[12px] font-medium bg-theme-blue text-white rounded shadow-sm">
            1
          </button>
          <button className="w-7 h-7 flex items-center justify-center text-[12px] font-medium text-gray-600 dark:text-dark-text-main rounded border border-transparent">
            2
          </button>
          <button className="px-2.5 py-1.5 text-[12px] font-medium text-theme-blue rounded border border-transparent">
            Next
          </button>
        </div>
      </div>

    </div>
  );
};

export default NewlyAddedProducts;