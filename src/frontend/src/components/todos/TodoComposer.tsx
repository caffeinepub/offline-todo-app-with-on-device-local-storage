import { useState, FormEvent } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface TodoComposerProps {
  onAdd: (title: string) => void;
}

export function TodoComposer({ onAdd }: TodoComposerProps) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle) {
      onAdd(trimmedTitle);
      setTitle('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 h-12 text-base"
        autoFocus
      />
      <Button
        type="submit"
        size="lg"
        className="h-12 px-6"
        disabled={!title.trim()}
      >
        <Plus className="w-5 h-5 mr-2" />
        Add
      </Button>
    </form>
  );
}
