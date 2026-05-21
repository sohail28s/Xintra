// import React from 'react';
// import { ArrowRight } from 'lucide-react';
// import {transactionsData} from "../../Data/DashboardData.js"


// const LatestTransactions = () => {
//   return (
//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50">
//         <h6 className="text-base font-medium text-gray-800 m-0 leading-none">
//           Latest Transactions
//         </h6>
//         <a 
//           href="#!" 
//           className="flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-gray-500 bg-gray-50 border border-gray-100 rounded hover:bg-gray-100 transition-colors"
//         >
//           View All <ArrowRight size={14} />
//         </a>
//       </div>

//       <div className="flex-1 w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-4 pb-4">
      
//         <table className="w-full text-left border-collapse min-w-[280px]">
          
//           <thead>
//             <tr className="border-b border-gray-50">
//               <th className="py-3 pr-4 text-sm font-medium text-gray-800 whitespace-nowrap">Product</th>
//               <th className="py-3 px-4 text-sm font-medium text-gray-800 whitespace-nowrap">Price</th>
//               <th className="py-3 pl-4 text-sm font-medium text-gray-800 whitespace-nowrap text-right">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {transactionsData.map((item, index) => (
//               <tr 
//                 key={item.id} 
//                 className={`hover:bg-gray-50/50 transition-colors ${index !== transactionsData.length - 1 ? "border-b border-gray-50" : ""}`}
//               >
//                 <td className="py-3 pr-4">
//                   <div className="flex items-center gap-2.5">
//                     <img 
//                       src={item.img} 
//                       alt={item.name} 
//                       className="w-8 h-8 rounded shrink-0 object-cover"
//                     />
//                     <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{item.name}</span>
//                   </div>
//                 </td>

//                 <td className="py-3 px-4 text-sm font-medium text-gray-800 whitespace-nowrap">
//                   {item.price}
//                 </td>

//                 <td className="py-3 pl-4 text-right">
//                   <span className={`${item.statusBg} text-white px-2 py-1 rounded flex items-center justify-center w-max ml-auto min-w-[65px] text-[10px] sm:text-xs font-medium tracking-wide shrink-0`}>
//                     {item.status}
//                   </span>
//                 </td>

//               </tr>
//             ))}
//           </tbody>

//         </table>
//       </div>

//     </div>
//   );
// };

// export default LatestTransactions;





import React from 'react';
import { ArrowRight } from 'lucide-react';
import {transactionsData} from "../../../Data/Dashboard/SalesData.js"


const LatestTransactions = () => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Latest Transactions
        </h6>
        <a 
          href="#!" 
          className="flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input border border-gray-100 dark:border-dark-border rounded hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All <ArrowRight size={14} />
        </a>
      </div>

      <div className="flex-1 w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-4 pb-4">
      
        <table className="w-full text-left border-collapse min-w-[280px]">
          
          <thead>
            <tr className="border-b border-gray-50 dark:border-dark-border">
              <th className="py-3 pr-4 text-sm font-medium text-gray-800 dark:text-dark-text-title whitespace-nowrap">Product</th>
              <th className="py-3 px-4 text-sm font-medium text-gray-800 dark:text-dark-text-title whitespace-nowrap">Price</th>
              <th className="py-3 pl-4 text-sm font-medium text-gray-800 dark:text-dark-text-title whitespace-nowrap text-right">Status</th>
            </tr>
          </thead>

          <tbody>
            {transactionsData.map((item, index) => (
              <tr 
                key={item.id} 
                className={`hover:bg-gray-50/50 dark:hover:bg-dark-hover transition-colors ${index !== transactionsData.length - 1 ? "border-b border-gray-50 dark:border-dark-border" : ""}`}
              >
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-8 h-8 rounded shrink-0 object-cover"
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-dark-text-main whitespace-nowrap">{item.name}</span>
                  </div>
                </td>

                <td className="py-3 px-4 text-sm font-medium text-gray-800 dark:text-dark-text-title whitespace-nowrap">
                  {item.price}
                </td>

                <td className="py-3 pl-4 text-right">
                  <span className={`${item.statusBg} text-white px-2 py-1 rounded flex items-center justify-center w-max ml-auto min-w-[65px] text-[10px] sm:text-xs font-medium tracking-wide shrink-0`}>
                    {item.status}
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

export default LatestTransactions;