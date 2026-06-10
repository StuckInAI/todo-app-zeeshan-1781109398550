import { useState } from 'react';
import { Check, Trash2, Pencil, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const saveEdit = () => {
    onUpdate(todo.id, draft);
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEdit();
  };

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-3 py-3 transition hover:border-indigo-200 hover:shadow-sm',
        todo.completed && 'opacity-70'
      )}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
          todo.completed
            ? 'border-indigo-600 bg-indigo-600 text-white'
            : 'border-gray-300 hover:border-indigo-400'
        )}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed && <Check className="h-4 w-4" />}
      </button>

      {editing ? (
        <input
          type="text"
          value={draft}
          autoFocus
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          onBlur={saveEdit}
          className="flex-1 rounded border border-indigo-300 bg-white px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-100"
        />
      ) : (
        <span
          className={clsx(
            'flex-1 cursor-pointer text-gray-800',
            todo.completed && 'text-gray-400 line-through'
          )}
          onDoubleClick={() => setEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
        {editing ? (
          <button
            onClick={cancelEdit}
            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            aria-label="Cancel edit"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-indigo-600"
            aria-label="Edit todo"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
          aria-label="Delete todo"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
