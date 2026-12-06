import { Loader2 } from "lucide-react";
export default function LoadingState({ label = "Loading…" }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center gap-2 text-rose" role="status">
      <Loader2 className="h-5 w-5 animate-spin" /> {label}
    </div>
  );
}
