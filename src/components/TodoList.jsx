import { AnimatePresence, motion } from 'framer-motion';
import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onDelete, onEdit, categories }) {
  const getCategoryById = (id) => {
    return categories.find(cat => cat.id === id);
  };

  return (
    <AnimatePresence>
      <div className="space-y-2">
        {todos.map((todo, index) => (
          <motion.div
            key={todo.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: index * 0.05 }}
          >
            <TodoItem
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
              category={getCategoryById(todo.categoryId)}
            />
          </motion.div>
        ))}
      </div>
    </AnimatePresence>
  );
}