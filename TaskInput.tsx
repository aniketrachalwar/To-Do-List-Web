import React from 'react';

interface TaskInputProps {
    newTaskText: string;
    setNewTaskText: (text: string) => void;
    newDueDate: string;
    setNewDueDate: (date: string) => void;
    onAddTask: (e: React.FormEvent) => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ newTaskText, setNewTaskText, newDueDate, setNewDueDate, onAddTask }) => {
    return (
        <form onSubmit={onAddTask} className="flex flex-col sm:flex-row items-center gap-3">
            <input 
                type="text" 
                id="taskInput" 
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="Add a new task..."
                autoComplete="off"
                className="w-full sm:flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300"
            />
            <div className="flex w-full sm:w-auto items-center gap-3">
                <input
                    type="date"
                    id="dueDateInput"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="flex-1 sm:flex-none px-4 py-3 border-2 border-gray-200 rounded-lg text-base text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300"
                />
                <button 
                    id="addBtn" 
                    type="submit"
                    title="Add task"
                    aria-label="Add task"
                    className="p-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg cursor-pointer transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center aspect-square"
                    disabled={!newTaskText.trim()}
                >
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                   </svg>
                </button>
            </div>
        </form>
    );
};

export default TaskInput;
