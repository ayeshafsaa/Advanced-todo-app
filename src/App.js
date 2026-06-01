import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterButtons from './components/FilterButtons';
import { requestNotificationPermission, notifyTasks } from './utils/notifications';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isDark, setIsDark] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [categories, setCategories] = useState([
    { id: 1, name: 'Work', color: 'bg-blue-500' },
    { id: 2, name: 'Personal', color: 'bg-purple-500' },
    { id: 3, name: 'Shopping', color: 'bg-green-500' },
    { id: 4, name: 'Health', color: 'bg-pink-500' },
  ]);

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Request notification permission on app load
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
    // Check for notifications when todos change
    notifyTasks(todos);
  }, [todos]);

  const addTodo = (text, dueDate, priority ,categoryId) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
      dueDate: dueDate || null,
      priority: priority || 'medium',
      categoryId: categoryId || categories[0].id,
      createdAt: new Date().toLocaleDateString(),
      
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };
   // Add new category
const addCategory = (name, color) => {
  const newCategory = {
    id: Date.now(),
    name: name,
    color: color,
  };
  setCategories([...categories, newCategory]);
};

// Delete category
const deleteCategory = (id) => {
  setCategories(categories.filter(cat => cat.id !== id));
  // Reset todos with deleted category to first category
  setTodos(todos.map(todo => 
    todo.categoryId === id ? { ...todo, categoryId: categories[0].id } : todo
  ));
};

// Get category by ID
const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id);
};
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    if (categoryFilter !== 'all' && todo.categoryId !== parseInt(categoryFilter)) return false;
    return true;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const progress = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold text-white mb-2">My Tasks</h1>
            <p className="text-purple-100">Stay organized and productive</p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsDark(!isDark)}
            className="fixed top-8 right-8 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition"
          >
            {isDark ? '☀️' : '🌙'}
            
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-2xl overflow-hidden"
          >
            {todos.length > 0 && (
              <div className="h-2 bg-gray-200">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500"
                />
              </div>
            )}

            <div className="p-6 border-b border-gray-200">
            <TodoInput 
             onAdd={addTodo}
             categories={categories}
              />
            </div>

            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
              <div>
                <p className="text-gray-600 text-sm">
                  <span className="font-bold text-purple-600">{todos.length}</span> total •
                  <span className="font-bold text-green-600 ml-1">{completedCount}</span> completed
                </p>
              </div>
              <div className="text-sm font-semibold text-purple-600">
                {Math.round(progress)}% done
              </div>
            </div>

            <div className="px-6 py-4 border-b border-gray-200">
              <FilterButtons
                currentFilter={filter}
                onFilterChange={setFilter}
              />
            </div>
            {/* Category Filter */}
           <div className="px-6 py-4 border-b border-gray-200">
           <div className="flex flex-wrap gap-2">
           <motion.button
             key="all"
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={() => setCategoryFilter('all')}
             className={`px-4 py-2 rounded-lg font-semibold transition ${
             categoryFilter === 'all'
             ? 'bg-gray-800 text-white'
             : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
             >
           📋 All Categories
             </motion.button>
 
          {categories.map((category) => (
          <motion.button
          key={category.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCategoryFilter(String(category.id))}
          className={`px-4 py-2 rounded-lg font-semibold transition text-white ${
          categoryFilter === String(category.id)
            ? category.color
            : 'bg-gray-300 opacity-60 hover:opacity-80'
          }`}
             >
        {category.name}
         </motion.button>
          ))}
         </div>
          </div>

            <div className="p-6">
              {filteredTodos.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-5xl mb-4">
                    {filter === 'completed' ? '🎉' : filter === 'active' ? '📋' : '✨'}
                  </div>
                  <p className="text-gray-400 text-lg">
                    {filter === 'completed'
                      ? 'No completed tasks yet'
                      : filter === 'active'
                      ? 'All done! Great job!'
                      : 'No tasks yet. Add one to get started!'}
                  </p>
                </motion.div>
              ) : (
                <TodoList
                  todos={filteredTodos}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                  categories={categories}
                />
              )}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center text-white mt-8 text-sm"
          >
            Your tasks are saved automatically 💾
          </motion.p>
        </div>
      </div>
    </div>
  );
}