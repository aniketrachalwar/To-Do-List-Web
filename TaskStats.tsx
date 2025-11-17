
import React from 'react';

interface TaskStatsProps {
    completedCount: number;
    totalCount: number;
}

const TaskStats: React.FC<TaskStatsProps> = ({ completedCount, totalCount }) => {
    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    return (
        <div className="pt-5 border-t-2 border-gray-200">
            <div className="flex justify-between text-gray-600 text-sm mb-2">
                <span>Total: {totalCount}</span>
                <span>Completed: {completedCount}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
};

export default TaskStats;
