import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import type { Todo, Filter } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/uid';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const todo: Todo = {
      id: uid(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [todo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTodo = (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      deleteTodo(id);
      return;
    }
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <div className="min-h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <header className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <ListTodo className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Todos</h1>
            <p className="text-sm text-gray-500">Stay focused. Get things done.</p>
          </div>
        </header>

        <div className="rounded-2xl bg-white p-6 shadow-xl shadow-indigo-100/50 ring-1 ring-gray-100">
          <TodoInput onAdd={addTodo} />

          <div className="mt-6">
            <FilterBar
              filter={filter}
              setFilter={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </div>

          <div className="mt-4">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-12 text-center">
                <CheckCircle2 className="mb-3 h-10 w-10 text-gray-300" />
                <p className="text-gray-500">
                  {filter === 'completed'
                    ? 'No completed tasks yet.'
                    : filter === 'active'
                    ? 'Nothing left to do. Great job!'
                    : 'No tasks yet. Add one above!'}
                </p>
              </div>
            ) : (
              <TodoList
                todos={filtered}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Your todos are saved locally in your browser.
        </p>
      </div>
    </div>
  );
}
