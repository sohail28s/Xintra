// import React from 'react';
// import { Col } from 'react-bootstrap';
// import { ArrowUp, ArrowDown } from 'lucide-react';
// import { statCardsData } from '../../Data/DashboardData';

// const SingleStatCard = ({ item }) => {
//   return (
//     <div className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm flex flex-col justify-between h-max font-poppins transition-all hover:shadow-md">
      
//       <div className="flex justify-between items-start gap-4">
//         <div className="flex flex-col">
//           <span className="text-sm text-gray-500 font-medium leading-none mb-2.5">
//             {item.title}
//           </span>
//           <h4 className="text-2xl font-semibold text-gray-800 leading-none m-0">
//             {item.value}
//           </h4>
//         </div>
        
//         <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${item.iconBg} ${item.iconColor}`}>
//           <item.Icon size={20} strokeWidth={2} />
//         </div>
//       </div>

//       <div className="mt-4 flex items-center text-xs text-gray-500 leading-none">
//         {item.isIncrease ? 'Increased By' : 'Decreased By'} 
//         <span className={`ml-1.5 flex items-center font-medium tracking-wide ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
//           {item.percentage}%
//           {item.isIncrease ? (
//             <ArrowUp size={14} className="ml-0.5" strokeWidth={2.5} />
//           ) : (
//             <ArrowDown size={14} className="ml-0.5" strokeWidth={2.5} />
//           )}
//         </span>
//       </div>

//     </div>
//   );
// };

// const StatCards = () => {
//   return (
   
//     <>
//       {statCardsData.map((item) => (
//         <Col xxl={3} xl={6} lg={6} md={6} sm={12} key={item.id}>
//           <SingleStatCard item={item} />
//         </Col>
//       ))}
//     </>
//   );
// };

// export default StatCards;





import React from 'react';
import { Col } from 'react-bootstrap';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { statCardsData } from '../../../Data/Dashboard/SalesData';

const SingleStatCard = ({ item }) => {
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-lg p-4 shadow-sm flex flex-col justify-between h-max font-poppins transition-all hover:shadow-md duration-300">
      
      <div className="flex justify-between items-start gap-4">
        <div className="flex flex-col">
          <span className="text-sm text-gray-500 dark:text-dark-text-main font-medium leading-none mb-2.5">
            {item.title}
          </span>
          <h4 className="text-2xl font-semibold text-gray-800 dark:text-dark-text-title leading-none m-0">
            {item.value}
          </h4>
        </div>
        
        <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${item.iconBg} ${item.iconColor}`}>
          <item.Icon size={20} strokeWidth={2} />
        </div>
      </div>

      <div className="mt-4 flex items-center text-xs text-gray-500 dark:text-dark-text-main leading-none">
        {item.isIncrease ? 'Increased By' : 'Decreased By'} 
        <span className={`ml-1.5 flex items-center font-medium tracking-wide ${item.isIncrease ? 'text-success' : 'text-danger'}`}>
          {item.percentage}%
          {item.isIncrease ? (
            <ArrowUp size={14} className="ml-0.5" strokeWidth={2.5} />
          ) : (
            <ArrowDown size={14} className="ml-0.5" strokeWidth={2.5} />
          )}
        </span>
      </div>

    </div>
  );
};

const StatCards = () => {
  return (
    <>
      {statCardsData.map((item) => (
        <Col xxl={3} xl={6} lg={6} md={6} sm={12} key={item.id}>
          <SingleStatCard item={item} />
        </Col>
      ))}
    </>
  );
};

export default StatCards;


