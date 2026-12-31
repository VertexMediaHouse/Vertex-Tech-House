import * as React from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { loadCal } from "@/lib/cal";
import { Navbar } from "./Navbar";
import { Footer, type ClosingCTA } from "./Footer";
import { FloatingWidgets } from "./FloatingWidgets";

export function PageShell({
  children,
  cta,
}: {
  children: React.ReactNode;
  /** heading and subtitle for the orange booking card above the footer */
  cta?: ClosingCTA;
}) {
  // wires up every "Book a call" button on the page to the Cal.com popup
  React.useEffect(() => void loadCal(), []);

  return (
    <ThemeProvider>
      <div className="relative min-h-[100dvh] w-full bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white">
        <Navbar />
        <main className="relative w-full">{children}</main>
        <Footer {...cta} />
        <FloatingWidgets />
      </div>
    </ThemeProvider>
  );
}
