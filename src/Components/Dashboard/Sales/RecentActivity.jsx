// // import { activityData } from '../../Data/DashboardData';
// const activityData = [
//   {
//     id: 1,
//     time: '12 Hrs',
//     name: 'John Doe',
//     dotColor: 'bg-theme-blue',
//     ringColor: 'ring-theme-blue/20',
//     content: <>Updated the product description for <span className="text-theme-blue font-medium hover:underline cursor-pointer transition-all">Widget X.</span></>
//   },
//   {
//     id: 2,
//     time: '4:32pm',
//     name: 'Jane Smith',
//     dotColor: 'bg-theme-magenta',
//     ringColor: 'ring-theme-magenta/20',
//     content: <>added a <span className="text-gray-800 font-medium">new user</span> with username <span className="text-theme-magenta font-medium">janesmith89.</span></>
//   },
//   {
//     id: 3,
//     time: '11:45am',
//     name: 'Michael Brown',
//     dotColor: 'bg-theme-hotpink',
//     ringColor: 'ring-theme-hotpink/20',
//     content: <>Changed the status of order <span className="text-gray-800 font-medium underline cursor-pointer hover:text-theme-hotpink transition-colors">#12345</span> to <span className="text-theme-hotpink font-medium">Shipped.</span></>
//   },
//   {
//     id: 4,
//     time: '9:27am',
//     name: 'David Wilson',
//     dotColor: 'bg-theme-coral',
//     ringColor: 'ring-theme-coral/20',
//     content: <>added <span className="text-theme-coral font-medium hover:underline cursor-pointer transition-all">John Smith</span> to academy group this day.</>
//   },
//   {
//     id: 5,
//     time: '8:56pm',
//     name: 'Robert Jackson',
//     dotColor: 'bg-theme-purple',
//     ringColor: 'ring-theme-purple/20',
//     content: <>added a comment to the task <span className="text-theme-purple font-medium hover:underline cursor-pointer transition-all">Update website layout.</span></>
//   }
// ];

// const RecentActivity = () => {
//   return (
//     <div className="bg-white rounded-lg shadow-sm font-poppins flex flex-col border border-gray-100 h-max">
      
//       <div className="flex justify-between items-center p-4 border-b border-gray-50">
//         <h6 className="text-base font-medium text-gray-800 m-0 leading-none">
//           Recent Activity
//         </h6>
        
//         <a 
//           href="#!" 
//           className="text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1.5 rounded border border-gray-100 hover:bg-gray-100 transition-colors"
//         >
//           View All
//         </a>
//       </div>
//       <div className="p-4 w-full">
//         <ul className="m-0 p-0 list-none">
          
//           {activityData.map((item, index) => (
//             <li key={item.id} className="flex items-start gap-4">
              
//               <div className="w-14 shrink-0 text-right text-[11px] font-medium text-gray-400 pt-1 leading-tight">
//                 {item.time}
//               </div>

//               <div className="flex flex-col items-center shrink-0 self-stretch">
//                 <div className={`w-2.5 h-2.5 rounded-full ring-[3px] border-[2px] border-white mt-1 shrink-0 z-10 ${item.dotColor} ${item.ringColor}`}></div>
                
//                 {index !== activityData.length - 1 && (
//                   <div className="w-px flex-1 bg-gray-200 my-1"></div>
//                 )}
//               </div>

//               <div className={`flex-1 ${index !== activityData.length - 1 ? 'pb-4' : 'pb-1'}`}>
//                 <div className="text-sm font-semibold text-gray-800 leading-tight mb-1">
//                   {item.name}
//                 </div>
//                 <div className="text-xs text-gray-500 leading-snug pr-2">
//                   {item.content}
//                 </div>
//               </div>

//             </li>
//           ))}

//         </ul>
//       </div>

//     </div>
//   );
// };

// export default RecentActivity;







import React from 'react';

// Keeping your local activityData for now
const activityData = [
  {
    id: 1,
    time: '12 Hrs',
    name: 'John Doe',
    dotColor: 'bg-theme-blue',
    ringColor: 'ring-theme-blue/20',
    content: <>Updated the product description for <span className="text-theme-blue font-medium hover:underline cursor-pointer transition-all">Widget X.</span></>
  },
  {
    id: 2,
    time: '4:32pm',
    name: 'Jane Smith',
    dotColor: 'bg-theme-magenta',
    ringColor: 'ring-theme-magenta/20',
    content: <>added a <span className="text-gray-800 dark:text-dark-text-title font-medium">new user</span> with username <span className="text-theme-magenta font-medium">janesmith89.</span></>
  },
  {
    id: 3,
    time: '11:45am',
    name: 'Michael Brown',
    dotColor: 'bg-theme-hotpink',
    ringColor: 'ring-theme-hotpink/20',
    content: <>Changed the status of order <span className="text-gray-800 dark:text-dark-text-title font-medium underline cursor-pointer hover:text-theme-hotpink transition-colors">#12345</span> to <span className="text-theme-hotpink font-medium">Shipped.</span></>
  },
  {
    id: 4,
    time: '9:27am',
    name: 'David Wilson',
    dotColor: 'bg-theme-coral',
    ringColor: 'ring-theme-coral/20',
    content: <>added <span className="text-theme-coral font-medium hover:underline cursor-pointer transition-all">John Smith</span> to academy group this day.</>
  },
  {
    id: 5,
    time: '8:56pm',
    name: 'Robert Jackson',
    dotColor: 'bg-theme-purple',
    ringColor: 'ring-theme-purple/20',
    content: <>added a comment to the task <span className="text-theme-purple font-medium hover:underline cursor-pointer transition-all">Update website layout.</span></>
  }
];

const RecentActivity = () => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm font-poppins flex flex-col border border-gray-100 dark:border-dark-border h-max transition-colors duration-300">
      
      <div className="flex justify-between items-center p-4 border-b border-gray-50 dark:border-dark-border">
        <h6 className="text-base font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Recent Activity
        </h6>
        
        <a 
          href="#!" 
          className="text-xs font-medium text-gray-500 dark:text-dark-text-main bg-gray-50 dark:bg-dark-input px-3 py-1.5 rounded border border-gray-100 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View All
        </a>
      </div>
      <div className="p-4 w-full">
        <ul className="m-0 p-0 list-none">
          
          {activityData.map((item, index) => (
            <li key={item.id} className="flex items-start gap-4">
              
              <div className="w-14 shrink-0 text-right text-[11px] font-medium text-gray-400 dark:text-dark-text-main/60 pt-1 leading-tight">
                {item.time}
              </div>

              <div className="flex flex-col items-center shrink-0 self-stretch">
                {/* The white border around the dot now becomes the card color in dark mode */}
                <div className={`w-2.5 h-2.5 rounded-full ring-[3px] border-[2px] border-white dark:border-dark-card mt-1 shrink-0 z-10 ${item.dotColor} ${item.ringColor}`}></div>
                
                {index !== activityData.length - 1 && (
                  <div className="w-px flex-1 bg-gray-200 dark:bg-dark-border my-1"></div>
                )}
              </div>

              <div className={`flex-1 ${index !== activityData.length - 1 ? 'pb-4' : 'pb-1'}`}>
                <div className="text-sm font-semibold text-gray-800 dark:text-dark-text-title leading-tight mb-1">
                  {item.name}
                </div>
                <div className="text-xs text-gray-500 dark:text-dark-text-main leading-snug pr-2">
                  {item.content}
                </div>
              </div>

            </li>
          ))}

        </ul>
      </div>

    </div>
  );
};

export default RecentActivity;