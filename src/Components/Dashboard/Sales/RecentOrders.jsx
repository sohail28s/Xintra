// import React, { useState } from 'react';
// import { Edit2, Trash2 } from 'lucide-react';
// import { initialOrders } from '../../Data/DashboardData';


// const RecentOrders = () => {
//   const [orders, setOrders] = useState(initialOrders);
//   const [selectedRows, setSelectedRows] = useState([1, 3, 4]); 

//   const handleDelete = (id) => {
//     setOrders(orders.filter(order => order.id !== id));
//     setSelectedRows(selectedRows.filter(rowId => rowId !== id));
//   };

//   const handleSelectRow = (id) => {
//     if (selectedRows.includes(id)) {
//       setSelectedRows(selectedRows.filter(rowId => rowId !== id)); 
//     } else {
//       setSelectedRows([...selectedRows, id]); 
//     }
//   };

//   const handleSelectAll = () => {
//     if (selectedRows.length === orders.length && orders.length > 0) {
//       setSelectedRows([]); 
//     } else {
//       setSelectedRows(orders.map(order => order.id)); 
//     }
//   };

//   const handleEdit = (id) => {
//     console.log(`Edit button clicked for order ID: ${id}`);
//   };

//   const Checkbox = ({ isChecked, onClick }) => (
//     <div 
//       onClick={onClick}
//       className={`w-4 h-4 rounded-sm border flex-shrink-0 flex items-center justify-center cursor-pointer transition-colors ${
     
//         isChecked ? 'bg-theme-blue border-theme-blue' : 'bg-white border-gray-300'
//       }`}
//     >
//       {isChecked && (
//         <svg className="w-[10px] h-[10px] text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
//           <path d="m6 10 3 3 6-6"/>
//         </svg>
//       )}
//     </div>
//   );

//   return (

//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50">
//         <div className="text-base font-medium text-gray-800 leading-none">
//           Recent Orders
//         </div>
//         <button className="text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1.5 rounded border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer">
//           View All
//         </button>
//       </div>

//       <div className="w-full flex-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-2">
//         <table className="w-full text-left border-collapse min-w-[850px]">
          
//           <thead>
//             <tr className="border-b border-gray-50">
//               <th className="py-3 px-4 w-[50px]">
//                 <div className="flex justify-center">
//                   <Checkbox 
//                     isChecked={orders.length > 0 && selectedRows.length === orders.length} 
//                     onClick={handleSelectAll} 
//                   />
//                 </div>
//               </th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 whitespace-nowrap">Customer</th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 whitespace-nowrap">Product</th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 text-center whitespace-nowrap">Quantity</th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 text-center whitespace-nowrap">Amount</th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 text-center whitespace-nowrap">Status</th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 whitespace-nowrap">Date Ordered</th>
//               <th className="py-3 px-4 font-medium text-sm text-gray-800 text-center whitespace-nowrap">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {orders.map((order, index) => {
//               const isSelected = selectedRows.includes(order.id);
//               const isLastRow = index === orders.length - 1;

//               return (
//                 <tr 
//                   key={order.id} 
//                   className={`${!isLastRow ? 'border-b border-gray-50' : ''} hover:bg-gray-50/50 transition-colors`}
//                 >
//                   <td className="py-3 px-4">
//                     <div className="flex justify-center">
//                       <Checkbox 
//                         isChecked={isSelected} 
//                         onClick={() => handleSelectRow(order.id)} 
//                       />
//                     </div>
//                   </td>
//                   <td className="py-3 px-4">
//                     <div className="flex items-center gap-3">
//                       <img src={order.img} alt={order.customer} className="w-8 h-8 rounded shrink-0 object-cover" />
//                       <div className="flex flex-col">
//                         <span className="text-sm font-medium text-gray-800 whitespace-nowrap leading-tight">{order.customer}</span>
//                         <span className="text-xs text-gray-500 whitespace-nowrap leading-tight">{order.email}</span>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{order.product}</td>
//                   <td className="py-3 px-4 text-sm text-gray-700 text-center whitespace-nowrap">{order.qty}</td>
//                   <td className="py-3 px-4 text-sm text-gray-700 text-center whitespace-nowrap">{order.amount}</td>

//                   <td className="py-3 px-4 text-center">
                    
//                     <span className={`px-2 py-1 rounded text-xs font-medium tracking-wide inline-block min-w-[70px] text-center shrink-0 ${order.statusColor}`}>
//                       {order.status}
//                     </span>
//                   </td>

//                   <td className="py-3 px-4 text-sm text-gray-700 whitespace-nowrap">{order.date}</td>

//                   <td className="py-3 px-4">
//                     <div className="flex items-center justify-center gap-1.5">
//                       <button 
//                         onClick={() => handleEdit(order.id)}
                       
//                         className="w-7 h-7 rounded bg-theme-green/10 text-theme-green flex items-center justify-center hover:bg-theme-green hover:text-white transition-colors cursor-pointer"
//                       >
//                         <Edit2 size={14} />
//                       </button>
//                       <button 
//                         onClick={() => handleDelete(order.id)}
                      
//                         className="w-7 h-7 rounded bg-theme-red/10 text-theme-red flex items-center justify-center hover:bg-theme-red hover:text-white transition-colors cursor-pointer"
//                       >
//                         <Trash2 size={14} />
//                       </button>
//                     </div>
//                   </td>

//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// };

// export default RecentOrders;





import React, { useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { initialOrders } from '../../../Data/Dashboard/SalesData';


const RecentOrders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedRows, setSelectedRows] = useState([1, 3, 4]); 

  const handleDelete = (id) => {
    setOrders(orders.filter(order => order.id !== id));
    setSelectedRows(selectedRows.filter(rowId => rowId !== id));
  };

  const handleSelectRow = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(rowId => rowId !== id)); 
    } else {
      setSelectedRows([...selectedRows, id]); 
    }
  };

  const handleSelectAll = () => {
    if (selectedRows.length === orders.length && orders.length > 0) {
      setSelectedRows([]); 
    } else {
      setSelectedRows(orders.map(order => order.id)); 
    }
  };

  const handleEdit = (id) => {
    console.log(`Edit button clicked for order ID: ${id}`);
  };

  const Checkbox = ({ isChecked, onClick }) => (
    <div 
      onClick={onClick}
      className={`w-4 h-4 rounded-sm border flex-shrink-0 flex items-center justify-center cursor-pointer transition-colors ${
        isChecked 
          ? 'bg-theme-blue border-theme-blue' 
          : 'bg-white dark:bg-dark-card border-gray-300 dark:border-dark-border'
      }`}
    >
      {isChecked && (
        <svg className="w-[10px] h-[10px] text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 10 3 3 6-6"/>
        </svg>
      )}
    </div>
  );

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col h-max border border-gray-100 dark:border-dark-border transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <div className="text-base font-medium text-gray-800 dark:text-dark-text-title leading-none">
          Recent Orders
        </div>
        <button className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors cursor-pointer">
          View All
        </button>
      </div>

      <div className="w-full flex-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-2">
        <table className="w-full text-left border-collapse min-w-[850px]">
          
          <thead>
            <tr className="border-b border-gray-50 dark:border-dark-border">
              <th className="py-3 px-4 w-[50px]">
                <div className="flex justify-center">
                  <Checkbox 
                    isChecked={orders.length > 0 && selectedRows.length === orders.length} 
                    onClick={handleSelectAll} 
                  />
                </div>
              </th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title whitespace-nowrap">Customer</th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title whitespace-nowrap">Product</th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title text-center whitespace-nowrap">Quantity</th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title text-center whitespace-nowrap">Amount</th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title text-center whitespace-nowrap">Status</th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title whitespace-nowrap">Date Ordered</th>
              <th className="py-3 px-4 font-medium text-sm text-gray-800 dark:text-dark-text-title text-center whitespace-nowrap">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => {
              const isSelected = selectedRows.includes(order.id);
              const isLastRow = index === orders.length - 1;

              return (
                <tr 
                  key={order.id} 
                  className={`${!isLastRow ? 'border-b border-gray-50 dark:border-dark-border' : ''} hover:bg-gray-50/50 dark:hover:bg-dark-hover transition-colors`}
                >
                  <td className="py-3 px-4">
                    <div className="flex justify-center">
                      <Checkbox 
                        isChecked={isSelected} 
                        onClick={() => handleSelectRow(order.id)} 
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={order.img} alt={order.customer} className="w-8 h-8 rounded shrink-0 object-cover" />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-800 dark:text-dark-text-title whitespace-nowrap leading-tight">{order.customer}</span>
                        <span className="text-xs text-gray-500 dark:text-dark-text-main whitespace-nowrap leading-tight">{order.email}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-dark-text-main whitespace-nowrap">{order.product}</td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-dark-text-main text-center whitespace-nowrap">{order.qty}</td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-dark-text-main text-center whitespace-nowrap">{order.amount}</td>

                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-medium tracking-wide inline-block min-w-[70px] text-center shrink-0 ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-dark-text-main whitespace-nowrap">{order.date}</td>

                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button 
                        onClick={() => handleEdit(order.id)}
                        className="w-7 h-7 rounded bg-theme-green/10 text-theme-green flex items-center justify-center hover:bg-theme-green hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(order.id)}
                        className="w-7 h-7 rounded bg-theme-red/10 text-theme-red flex items-center justify-center hover:bg-theme-red hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default RecentOrders;