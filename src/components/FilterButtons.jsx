import { motion } from 'framer-motion';

export default function FilterButtons({ currentFilter, onFilterChange }) {
  const filters = [
    { id: 'all', label: 'All', icon: '📋' },
    { id: 'active', label: 'Active', icon: '⏳' },
    { id: 'completed', label: 'Completed', icon: '✅' },
  ];

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <motion.button
          key={filter.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFilterChange(filter.id)}
          className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-1 ${
            currentFilter === filter.id
              ? 'bg-purple-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {filter.icon} {filter.label}
        </motion.button>
      ))}
    </div>
  );
}