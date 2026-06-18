import Link from "next/link";
import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex size-16 items-center justify-center rounded-lg border border-primary/25 bg-primary/10">
        <SearchX className="size-8 text-primary" aria-hidden="true" />
      </div>
      <h1 className="font-display text-4xl font-black text-foreground">Skin not found</h1>
      <p className="mt-4 text-muted-foreground">
        That listing may have moved, changed names, or not yet be indexed by the CS2 metadata API.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Return to discovery</Link>
      </Button>
    </main>
  );
}
