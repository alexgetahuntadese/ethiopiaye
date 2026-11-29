import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function NeedRequest() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="font-display text-2xl font-bold">Start with your request</h1>
      <p className="mt-2 text-muted-foreground">Fill in the short form first so we can build your personal checklist.</p>
      <Button asChild className="mt-6 rounded-full"><Link to="/request">Go to request form</Link></Button>
    </div>
  );
}
