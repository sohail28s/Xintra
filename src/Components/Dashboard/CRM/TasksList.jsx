import React, { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { initialTasks } from '../../../Data/Dashboard/CRM';

const TasksList = () => {
  const [activeTab, setActiveTab] = useState('Today');
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, isChecked: !task.isChecked } : task
    ));
  };

  const filteredTasks = tasks.filter(task => task.tab === activeTab);

  const getTabClass = (tabName) => {
    const isActive = activeTab === tabName;
    return `px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-all cursor-pointer ${
      isActive 
        ? 'bg-theme-blue/10 text-theme-blue dark:bg-theme-blue/20' 
        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-dark-input dark:text-dark-text-main dark:hover:bg-white/10 dark:hover:text-white'
    }`;
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl shadow-sm flex flex-col h-full w-full font-poppins transition-colors duration-300">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 border-b border-gray-50 dark:border-dark-border shrink-0 gap-4 sm:gap-0">
        
        <h6 className="text-[16px] font-medium text-gray-800 dark:text-dark-text-title m-0 leading-none">
          Tasks List
        </h6>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab('Today')}
            className={getTabClass('Today')}
          >
            Today
          </button>
          <button 
            onClick={() => setActiveTab('Upcoming')}
            className={getTabClass('Upcoming')}
          >
            Upcoming
          </button>
        </div>
      </div>

      <div className="flex-1  p-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <ul className="m-0 p-0 flex flex-col list-none">
          
          {filteredTasks.map((task) => (
            <li 
              key={task.id} 
              className="flex items-center justify-between p-3 border-b border-gray-50 dark:border-dark-border last:border-none hover:bg-gray-50/50 dark:hover:bg-dark-hover transition-colors rounded-lg group"
            >
              
              <div className="flex items-start gap-3">
                
                <div className="pt-1 shrink-0">
                  <input 
                    type="checkbox" 
                    checked={task.isChecked}
                    onChange={() => toggleTask(task.id)}
                    className="w-4 h-4 rounded border-gray-300 text-theme-blue focus:ring-theme-blue/50 cursor-pointer accent-theme-blue dark:border-white/10 dark:bg-white/5"
                  />
                </div>
                
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-medium text-gray-800 dark:text-dark-text-title transition-colors">
                      {task.title}
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full ${task.iconColor}`}></span>
                  </div>
                  
                  <p className="text-[12px] text-gray-500 dark:text-dark-text-main m-0 leading-none">
                    {task.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                
                <button className="w-7 h-7 flex items-center justify-center rounded-md bg-theme-cyan/10 text-theme-cyan hover:bg-theme-cyan hover:text-white transition-colors cursor-pointer">
                  <Edit size={13} strokeWidth={2.5} />
                </button>
                
                <button className="w-7 h-7 flex items-center justify-center rounded-md bg-theme-red/10 text-theme-red hover:bg-theme-red hover:text-white transition-colors cursor-pointer">
                  <Trash2 size={12} strokeWidth={2.5} />
                </button>

              </div>

            </li>
          ))}

        </ul>
      </div>

    </div>
  );
};

export default TasksList;