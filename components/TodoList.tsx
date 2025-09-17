import React, { useState } from 'react';
import type { Todo } from '../types';
import { CloseIcon, TrashIcon } from './Icons';

interface TodoListProps {
  isOpen: boolean;
  onClose: () => void;
  todos: Todo[];
  onAddTask: (text: string) => void;
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ 
    isOpen, 
    onClose, 
    todos, 
    onAddTask, 
    onToggleTodo, 
    onDeleteTodo 
}) => {
  const [newTaskText, setNewTaskText] = useState('');

  if (!isOpen) {
    return null;
  }

  const handleAddTask = () => {
    onAddTask(newTaskText);
    setNewTaskText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md m-4 flex flex-col animate-modal-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-emerald-400">My AgriHealth Tasks</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-700 transition-colors">
            <CloseIcon className="w-6 h-6 text-slate-400" />
          </button>
        </header>

        <div className="p-4 flex-grow overflow-y-auto max-h-[60vh]">
          {todos.length === 0 ? (
            <p className="text-slate-400 text-center py-8">Your task list is empty.</p>
          ) : (
            <ul className="space-y-3">
              {todos.map((todo) => (
                <li key={todo.id} className="flex items-center bg-slate-700/50 p-3 rounded-lg group">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggleTodo(todo.id)}
                    className="h-5 w-5 rounded bg-slate-600 border-slate-500 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className={`ml-3 flex-grow ${todo.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                    {todo.text}
                  </span>
                  <button 
                    onClick={() => onDeleteTodo(todo.id)}
                    className="ml-2 p-1 text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Delete task: ${todo.text}`}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="p-4 border-t border-slate-700 flex gap-2">
            <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add a new task..."
                className="flex-grow bg-slate-700 text-white placeholder-slate-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition duration-200"
            />
            <button
                onClick={handleAddTask}
                disabled={!newTaskText.trim()}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
            >
                Add
            </button>
        </footer>
      </div>
    </div>
  );
};
