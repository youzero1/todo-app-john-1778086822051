import { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function handleEditStart() {
    setEditValue(todo.text);
    setEditing(true);
  }

  function handleEditSave() {
    if (editValue.trim()) {
      onEdit(todo.id, editValue);
    }
    setEditing(false);
  }

  function handleEditCancel() {
    setEditValue(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={styles.checkbox}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <span className={styles.checkboxInner}>
          {todo.completed && <Check size={12} strokeWidth={3} />}
        </span>
      </button>

      {editing ? (
        <div className={styles.editRow}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className={clsx(styles.action, styles.save)} onClick={handleEditSave} aria-label="Save">
            <Check size={15} />
          </button>
          <button className={clsx(styles.action, styles.cancel)} onClick={handleEditCancel} aria-label="Cancel">
            <X size={15} />
          </button>
        </div>
      ) : (
        <>
          <span className={styles.text}>{todo.text}</span>
          <div className={styles.actions}>
            <button
              className={clsx(styles.action, styles.edit)}
              onClick={handleEditStart}
              aria-label="Edit task"
            >
              <Pencil size={14} />
            </button>
            <button
              className={clsx(styles.action, styles.delete)}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete task"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </>
      )}
    </li>
  );
}
