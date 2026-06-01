import { useState } from 'react';
import { motion } from 'framer-motion';

export default function TodoItem({ todo, onToggle, onDelete, onEdit, category }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setIsEditing(false);
    }
  };

  const getDaysRemaining = (dueDate) => {
    if (!dueDate) return null;
    const due = new Date(dueDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDateStatus = (dueDate) => {
    if (!dueDate) return null;
    const daysRemaining = getDaysRemaining(dueDate);
    
    if (daysRemaining < 0) {
      return { label: 'Overdue', color: 'bg-red-100 text-red-700', icon: '🔴' };
    } else if (daysRemaining === 0) {
      return { label: 'Today', color: 'bg-yellow-100 text-yellow-700', icon: '🟡' };
    } else if (daysRemaining <= 3) {
      return { label: `${daysRemaining}d`, color: 'bg-orange-100 text-orange-700', icon: '⚠️' };
    } else {
      return { label: `${daysRemaining}d`, color: 'bg-green-100 text-green-700', icon: '🟢' };
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    }
  };

  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'high':
        return '🔴';
      case 'low':
        return '🟢';
      default:
        return '🟡';
    }
  };

  const dateStatus = getDateStatus(todo.dueDate);
  const formattedDate = todo.dueDate ? new Date(todo.dueDate + 'T00:00:00').toLocaleDateString() : null;
  const priorityColor = getPriorityColor(todo.priority);
  const priorityIcon = getPriorityIcon(todo.priority);

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className={`flex flex-col gap-2 p-4 rounded-lg border-2 transition ${
        todo.completed
          ? 'bg-gray-50 border-gray-200'
          : 'bg-white border-gray-200 hover:border-purple-300'
      }`}
    >
      {/* Main Row */}
      <div className="flex items-center gap-3">
        <motion.input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 rounded cursor-pointer accent-purple-500"
        />

        <div className="flex-1">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleEdit}
              autoFocus
              className="w-full px-2 py-1 border border-purple-300 rounded focus:outline-none"
            />
          ) : (
            <span className={todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'}>
              {todo.text}
            </span>
          )}
        </div>

        {/* Category Badge */}
        {category && (
          <span className={`text-xs font-bold px-2 py-1 rounded text-white whitespace-nowrap ${category.color}`}>
            🏷️ {category.name}
          </span>
        )}

        {/* Priority Badge */}
        <span className={`text-xs font-bold px-2 py-1 rounded border-2 whitespace-nowrap ${priorityColor}`}>
          {priorityIcon} {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
        </span>

        {/* Due Date Badge */}
        {dateStatus && (
          <span className={`text-xs font-semibold px-2 py-1 rounded whitespace-nowrap ${dateStatus.color}`}>
            {dateStatus.icon} {dateStatus.label}
          </span>
        )}

        {/* Actions */}
        <div className="flex gap-1">
          {!isEditing && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              ✏️
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(todo.id)}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            🗑️
          </motion.button>
        </div>
      </div>

      {/* Meta Information */}
      {formattedDate && (
        <div className="text-xs text-gray-500 ml-8">
          📅 Due: {formattedDate}
        </div>
      )}
    </motion.div>
  );
}