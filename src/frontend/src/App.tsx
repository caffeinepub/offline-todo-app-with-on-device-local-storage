import { TodoComposer } from './components/todos/TodoComposer';
import { TodoItem } from './components/todos/TodoItem';
import { TodoEmptyState } from './components/todos/TodoEmptyState';
import { useTodos } from './features/todos/useTodos';
import { CheckCircle2 } from 'lucide-react';
import { SiCaffeine } from 'react-icons/si';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);
  const hasCompletedTodos = completedTodos.length > 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">My Tasks</h1>
              <p className="text-sm text-muted-foreground">
                {activeTodos.length} active {activeTodos.length === 1 ? 'task' : 'tasks'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container max-w-2xl mx-auto px-4 py-8">
        {/* Add Todo Form */}
        <div className="mb-8">
          <TodoComposer onAdd={addTodo} />
        </div>

        {/* Todo List or Empty State */}
        {todos.length === 0 ? (
          <TodoEmptyState />
        ) : (
          <div className="space-y-6">
            {/* Active Todos */}
            {activeTodos.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-1">
                  Active
                </h2>
                <div className="space-y-2">
                  {activeTodos.map(todo => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={toggleTodo}
                      onDelete={deleteTodo}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Completed Todos */}
            {hasCompletedTodos && (
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Completed
                  </h2>
                  <button
                    onClick={clearCompleted}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Clear all
                  </button>
                </div>
                <div className="space-y-2">
                  {completedTodos.map(todo => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={toggleTodo}
                      onDelete={deleteTodo}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-auto">
        <div className="container max-w-2xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
            © 2026. Built with{' '}
            <span className="inline-flex items-center gap-1 text-primary font-medium">
              <SiCaffeine className="w-4 h-4" />
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                caffeine.ai
              </a>
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
