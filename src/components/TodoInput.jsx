import { useState } from 'react';
import { motion } from 'framer-motion';

export default function TodoInput({ onAdd, categories }) {
  const [input, setInput] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input, dueDate || null, priority, categoryId);
      setInput('');
      setDueDate('');
      setPriority('medium');
      setCategoryId(categories[0]?.id || 1);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Title and Date */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          min={today}
          className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
        />
      </div>

      {/* Priority Selector */}
      <div className="flex gap-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="priority"
            value="high"
            checked={priority === 'high'}
            onChange={(e) => setPriority(e.target.value)}
            className="w-4 h-4 accent-red-500"
          />
          <span className="text-sm font-semibold text-red-600">🔴 High</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="priority"
            value="medium"
            checked={priority === 'medium'}
            onChange={(e) => setPriority(e.target.value)}
            className="w-4 h-4 accent-yellow-500"
          />
          <span className="text-sm font-semibold text-yellow-600">🟡 Medium</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="priority"
            value="low"
            checked={priority === 'low'}
            onChange={(e) => setPriority(e.target.value)}
            className="w-4 h-4 accent-green-500"
          />
          <span className="text-sm font-semibold text-green-600">🟢 Low</span>
        </label>
      </div>

      {/* Category Selector */}
      <div className="flex gap-2 items-center">
        <label className="text-sm font-semibold text-gray-700">Category:</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(Number(e.target.value))}
          className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
      >
        Add Task
      </motion.button>
    </form>
  );
}