import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cantareira" },
      {
        name: "description",
        content: "Redirecionando para o site da Cantareira.",
      },
      { property: "og:title", content: "Cantareira" },
      {
        property: "og:description",
        content: "Redirecionando para o site da Cantareira.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

export function Index() {
  useEffect(() => {
    window.location.replace("/cantareira/");
  }, []);

  return null;
}
