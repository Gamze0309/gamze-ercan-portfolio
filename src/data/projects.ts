import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: 1,
    title: "SlaTrap",
    description:
      "An open-source Node.js/TypeScript npm package for payment incident intelligence. It provides API inspection and interception utilities for payment failure analysis, and is being extended with RAG pipelines for contextual error diagnosis.",
    tags: ["TypeScript", "Node.js", "npm", "RAG", "LLM"],
    link: "https://www.npmjs.com/package/@slatrap/slatrap?activeTab=readme",
  },
  {
    id: 2,
    title: "Config-Driven Analytics Platform",
    description:
      "A config-driven suite of frontend demos: type-safe forms, React performance, and multi-tenant admin patterns. Built with a strong focus on scalability, type safety, and performance.",
    tags: ["React", "TypeScript", "HTML", "CSS"],
    link: "https://github.com/Gamze0309/config-driven-analytics-platform",
  },
  {
    id: 3,
    title: "Football World Cup Score Board Library",
    description:
      "A simple in-memory library for tracking live football match scores during the World Cup, built using a test-driven development (TDD) approach and following a layered architecture.",
    tags: ["Java", "TDD"],
    link: "https://github.com/Gamze0309/Sundaes-on-demand",
  },
];
