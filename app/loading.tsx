import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Loading content
        </p>
      </div>
    </div>
  );
}
