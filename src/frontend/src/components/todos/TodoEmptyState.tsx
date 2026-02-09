import { CheckCircle2, Sparkles } from 'lucide-react';

export function TodoEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1">
          <Sparkles className="w-6 h-6 text-accent fill-accent" />
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-2">All clear!</h2>
      <p className="text-muted-foreground max-w-sm">
        You don't have any tasks yet. Add your first task above to get started.
      </p>
    </div>
  );
}
