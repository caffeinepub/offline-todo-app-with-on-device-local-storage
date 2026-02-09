import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { Todo } from '../../features/todos/types';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div
      className={cn(
        'group flex items-center gap-3 p-4 rounded-xl border bg-card transition-all duration-200',
        'hover:shadow-sm hover:border-primary/20',
        todo.completed && 'opacity-60'
      )}
    >
      <Checkbox
        id={`todo-${todo.id}`}
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="w-5 h-5"
      />
      <label
        htmlFor={`todo-${todo.id}`}
        className={cn(
          'flex-1 text-base cursor-pointer select-none transition-all',
          todo.completed && 'line-through text-muted-foreground'
        )}
      >
        {todo.title}
      </label>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
