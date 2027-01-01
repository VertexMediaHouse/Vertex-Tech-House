import { cn } from "@/lib/utils";

// TODO(logo): placeholder, this is the VMH mark. Swap the <svg> below for the Vertex Tech House logo.
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={cn("h-8 w-8 shrink-0", className)}
    >
      <path
        d="M12 18C10 18 9 20 10 22L42 50L10 78C9 80 10 82 12 82H34C37 82 39 81 41 79L76 54C79 52 79 48 76 46L41 21C39 19 37 18 34 18H12Z"
        fill="#FF4B33"
      />
    </svg>
  );
}

// Full lockup: the chevron mark and the company name, as in the design PDF.
export function LogoLockup({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {/* Cropped viewBox drops the mark's built-in padding. */}
      <svg viewBox="8 16 72 68" fill="none" aria-hidden className="h-6 w-6 md:h-8 md:w-8">
        <path
          d="M12 18C10 18 9 20 10 22L42 50L10 78C9 80 10 82 12 82H34C37 82 39 81 41 79L76 54C79 52 79 48 76 46L41 21C39 19 37 18 34 18H12Z"
          fill="#FF4B33"
        />
      </svg>
      <span className="text-xl leading-none font-semibold tracking-tight whitespace-nowrap text-neutral-950 md:text-2xl dark:text-white">
        Vertex Tech House
      </span>
    </div>
  );
}
