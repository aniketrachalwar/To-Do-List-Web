import React, { useMemo } from 'react';
import { Task } from '../types';

interface TaskItemProps {
    task: Task;
    onToggleTask: (id: string) => void;
    onDeleteTask: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleTask, onDeleteTask }) => {

    const dueDateInfo = useMemo(() => {
        if (!task.dueDate) return { isOverdue: false, formattedDate: null };

        const [year, month, day] = task.dueDate.split('-').map(Number);
        const dueDate = new Date(year, month - 1, day);
        
        const formattedDate = dueDate.toLocaleDateString(undefined, {
            year: 'numeric', month: 'short', day: 'numeric'
        });

        if (task.completed) return { isOverdue: false, formattedDate };

        // An item is overdue if the current date is past the end of the due date.
        dueDate.setHours(23, 59, 59, 999);
        const isOverdue = new Date() > dueDate;

        return { isOverdue, formattedDate };
    }, [task.dueDate, task.completed]);

    return (
        <li 
            className={`
                bg-gray-50/80 p-4 rounded-lg flex items-center gap-4 transition-all duration-300 ease-in-out group
                ${task.completed ? 'opacity-60' : 'hover:bg-gray-100 hover:shadow-md hover:translate-x-1'}
                ${dueDateInfo.isOverdue ? 'border-l-4 border-red-500' : ''}
            `}
            data-id={task.id}
        >
            <input 
                type="checkbox" 
                className="h-6 w-6 cursor-pointer accent-indigo-500 flex-shrink-0" 
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
            />
            <div className="flex-1 flex flex-col">
                <span 
                    className={`
                        text-gray-800 break-words transition-all duration-300
                        ${task.completed ? 'line-through text-gray-500' : ''}
                    `}
                >
                    {task.text}
                </span>
                {dueDateInfo.formattedDate && (
                    <span className={`text-xs mt-1 ${dueDateInfo.isOverdue ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                        Due: {dueDateInfo.formattedDate}
                    </span>
                )}
            </div>
            <button 
                className="bg-red-500 text-white border-none px-3 py-1.5 rounded-md cursor-pointer text-sm font-semibold transition-all duration-200 transform scale-0 group-hover:scale-100 hover:bg-red-600 active:scale-95"
                onClick={() => onDeleteTask(task.id)}
            >
                Delete
            </button>
        </li>
    );
};

export default TaskItem;
