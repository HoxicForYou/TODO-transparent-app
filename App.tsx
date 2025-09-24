
import React, { useState, useEffect, useMemo } from 'react';
import type { Todo } from './types';
import { Filter } from './types';
import { PlusIcon } from './components/icons/PlusIcon';
import { TrashIcon } from './components/icons/TrashIcon';
import { CheckIcon } from './components/icons/CheckIcon';

// Helper function to get initial todos from localStorage
const getInitialTodos = (): Todo[] => {
  try {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch (error) {
    console.error("Error reading todos from localStorage", error);
    return [];
  }
};

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(getInitialTodos);
  const [newTodo, setNewTodo] = useState<string>('');
  const [filter, setFilter] = useState<Filter>(Filter.ALL);

  // Effect to save todos to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.error("Error saving todos to localStorage", error);
    }
  }, [todos]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim() === '') return;
    const todo: Todo = {
      id: crypto.randomUUID(),
      text: newTodo.trim(),
      completed: false,
    };
    setTodos([todo, ...todos]);
    setNewTodo('');
  };

  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  const handleClearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  }

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case Filter.ACTIVE:
        return todos.filter(todo => !todo.completed);
      case Filter.COMPLETED:
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);
  
  const activeCount = useMemo(() => todos.filter(todo => !todo.completed).length, [todos]);

  return (
    <div className="min-h-screen w-full font-sans text-white/90 p-4 sm:p-8">
      <div className="max-w-md mx-auto bg-slate-900/40 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden">
        <header className="p-6">
          <h1 className="text-4xl font-bold text-center tracking-widest uppercase">
            Todo
          </h1>
        </header>

        <div className="px-6 pb-4">
          <form onSubmit={handleAddTodo} className="relative flex items-center">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Create a new todo..."
              className="w-full py-3 pl-5 pr-12 text-base bg-slate-800/70 rounded-lg border border-slate-700 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300"
            />
            <button
              type="submit"
              aria-label="Add todo"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white bg-cyan-600 hover:bg-cyan-500 rounded-full transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!newTodo.trim()}
            >
              <PlusIcon className="w-5 h-5" />
            </button>
          </form>
        </div>

        <div className="mt-2 max-h-[40vh] overflow-y-auto">
            {filteredTodos.length > 0 ? (
                 <ul className="divide-y divide-slate-800/70">
                    {filteredTodos.map(todo => (
                        <li key={todo.id} className="flex items-center gap-4 px-6 py-4 group">
                             <button
                                onClick={() => handleToggleTodo(todo.id)}
                                className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-300 ${
                                    todo.completed
                                    ? 'border-cyan-500 bg-gradient-to-br from-cyan-500 to-blue-500'
                                    : 'border-slate-600 group-hover:border-cyan-500'
                                }`}
                                aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
                             >
                                {todo.completed && <CheckIcon className="w-4 h-4 text-white" />}
                             </button>
                             <span className={`flex-grow transition-colors duration-300 ${
                                 todo.completed ? 'line-through text-slate-500' : 'text-slate-200'
                             }`}>
                                {todo.text}
                             </span>
                             <button 
                                onClick={() => handleDeleteTodo(todo.id)}
                                className="ml-auto text-slate-500 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all duration-300"
                                aria-label="Delete todo"
                            >
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </li>
                    ))}
                 </ul>
            ) : (
                <p className="text-center text-slate-500 py-8">Your list is empty.</p>
            )}
        </div>
        
        <footer className="flex justify-between items-center text-sm text-slate-500 p-4 border-t border-slate-800/70">
            <span>{activeCount} items left</span>
            <div className="hidden sm:flex items-center gap-2">
                <button 
                    onClick={() => setFilter(Filter.ALL)} 
                    className={`font-medium transition-colors duration-300 hover:text-white ${filter === Filter.ALL ? 'text-cyan-500' : ''}`}
                >
                    All
                </button>
                <button 
                    onClick={() => setFilter(Filter.ACTIVE)} 
                    className={`font-medium transition-colors duration-300 hover:text-white ${filter === Filter.ACTIVE ? 'text-cyan-500' : ''}`}
                >
                    Active
                </button>
                <button 
                    onClick={() => setFilter(Filter.COMPLETED)} 
                    className={`font-medium transition-colors duration-300 hover:text-white ${filter === Filter.COMPLETED ? 'text-cyan-500' : ''}`}
                >
                    Completed
                </button>
            </div>
            <button onClick={handleClearCompleted} className="hover:text-white transition-colors duration-300">
                Clear Completed
            </button>
        </footer>
      </div>
      <div className="flex sm:hidden items-center justify-center gap-4 mt-4 p-4 bg-slate-900/40 backdrop-blur-2xl rounded-lg shadow-lg border border-slate-700/50 max-w-md mx-auto">
          <button 
              onClick={() => setFilter(Filter.ALL)} 
              className={`font-medium transition-colors duration-300 hover:text-white ${filter === Filter.ALL ? 'text-cyan-500' : 'text-slate-500'}`}
          >
              All
          </button>
          <button 
              onClick={() => setFilter(Filter.ACTIVE)} 
              className={`font-medium transition-colors duration-300 hover:text-white ${filter === Filter.ACTIVE ? 'text-cyan-500' : 'text-slate-500'}`}
          >
              Active
          </button>
          <button 
              onClick={() => setFilter(Filter.COMPLETED)} 
              className={`font-medium transition-colors duration-300 hover:text-white ${filter === Filter.COMPLETED ? 'text-cyan-500' : 'text-slate-500'}`}
          >
              Completed
          </button>
      </div>
    </div>
  );
};

export default App;
