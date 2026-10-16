import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  // Permanent home of the event is /2026-speak-life-comedy-fundraiser.
  beforeLoad: () => {
    throw redirect({ to: "/2026-speak-life-comedy-fundraiser" });
  },
  component: () => null,
});
