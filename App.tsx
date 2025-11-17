import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Task } from './types';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import EmptyState from './components/EmptyState';

// A session-level cache to track notified tasks to prevent re-notification
const notifiedOverdueTaskIds = new Set<string>();

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [notificationPermission, setNotificationPermission] = useState(Notification.permission);

  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('tasks');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.error("Failed to load tasks from local storage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to local storage:", error);
    }
  }, [tasks]);
  
  // Effect for handling notifications for overdue tasks
  useEffect(() => {
    if (notificationPermission !== 'granted') return;

    const intervalId = setInterval(() => {
      tasks.forEach(task => {
        if (!task.completed && task.dueDate && !notifiedOverdueTaskIds.has(task.id)) {
          const [year, month, day] = task.dueDate.split('-').map(Number);
          const dueDate = new Date(year, month - 1, day);
          dueDate.setHours(23, 59, 59, 999); // Task is overdue after this time

          if (new Date() > dueDate) {
            new Notification('Task Overdue!', {
              body: `Your task "${task.text}" is now overdue.`,
              icon: '/vite.svg'
            });
            notifiedOverdueTaskIds.add(task.id);
          }
        }
      });
    }, 1000 * 60 * 5); // Check every 5 minutes

    return () => clearInterval(intervalId);
  }, [tasks, notificationPermission]);

  const requestNotificationPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop notifications.');
      return;
    }
    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
  }, []);

  const handleAddTask = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const text = newTaskText.trim();
    if (text === '') {
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      text: text,
      completed: false,
      dueDate: newDueDate || undefined,
    };

    setTasks(prevTasks => [newTask, ...prevTasks]);
    setNewTaskText('');
    setNewDueDate('');
  }, [newTaskText, newDueDate]);

  const handleToggleTask = useCallback((id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, []);
  
  const completedCount = useMemo(() => tasks.filter(t => t.completed).length, [tasks]);
  const totalCount = tasks.length;
  
  const NotificationBell = () => {
      if (typeof Notification === 'undefined' || notificationPermission !== 'default') return null;
      return (
        <button 
          onClick={requestNotificationPermission}
          className="absolute top-6 right-6 text-gray-500 hover:text-indigo-600 transition-colors"
          aria-label="Enable notifications"
          title="Enable notifications"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
        </button>
      )
  }

  return (
    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 min-h-screen flex justify-center items-center p-4 font-sans">
      <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl w-full max-w-lg p-6 md:p-8 transform transition-all duration-500">
        <NotificationBell />
        <header className="mb-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">📝 My To-Do List</h1>
        </header>
        
        <main>
            <TaskInput 
                newTaskText={newTaskText}
                setNewTaskText={setNewTaskText}
                newDueDate={newDueDate}
                setNewDueDate={setNewDueDate}
                onAddTask={handleAddTask}
            />
            
            <div className="mt-6 max-h-[40vh] overflow-y-auto pr-2">
                {tasks.length > 0 ? (
                    <TaskList 
                        tasks={tasks} 
                        onToggleTask={handleToggleTask} 
                        onDeleteTask={handleDeleteTask}
                    />
                ) : (
                    <EmptyState />
                )}
            </div>
        </main>
        
        {totalCount > 0 && (
          <footer className="mt-6">
              <TaskStats completedCount={completedCount} totalCount={totalCount} />
          </footer>
        )}
      </div>
    </div>
  );
};

export default App;
