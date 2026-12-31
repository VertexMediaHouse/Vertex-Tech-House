import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { Industries } from "@/components/home/Industries";
import { Savings } from "@/components/home/Savings";
import { AskAI } from "@/components/home/AskAI";
import { Team } from "@/components/home/Team";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://vertextechhouse.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <Features />
      <Industries />
      <Savings />
      <AskAI />
      <Team />
    </PageShell>
  );
}
