import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';
import styles from './TodoPage.module.css';

export default function TodoPage() {
  const {
    todos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Tasks</h1>
          <p className={styles.subtitle}>
            {activeCount === 0 && todos.length > 0
              ? 'All tasks complete!'
              : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
          </p>
        </header>

        <TodoInput onAdd={addTodo} />

        {todos.length > 0 && (
          <>
            <div className={styles.bulkRow}>
              <button
                className={styles.toggleAll}
                onClick={toggleAll}
                title="Toggle all"
              >
                {todos.every((t) => t.completed) ? 'Unmark all' : 'Mark all done'}
              </button>
            </div>

            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />

            <TodoFooter
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </>
        )}

        {todos.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>✓</div>
            <p className={styles.emptyText}>No tasks yet. Add one above!</p>
          </div>
        )}
      </div>
    </div>
  );
}
