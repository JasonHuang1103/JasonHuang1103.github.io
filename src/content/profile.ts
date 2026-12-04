import type { Profile } from "./types";

export const profile: Profile = {
  name: "Po Hao (Jason) Huang",
  tagline: "Researching reliable evaluation of LLM agents: benchmarks and evaluators whose claims hold up.",
  affiliation: "B.A. Computer Science, UC Berkeley (2025)",
  location: "Berkeley, CA",
  about:
    "I graduated from UC Berkeley with a B.A. in Computer Science in 2025. My research is on reliable evaluation of LLM agents: building benchmarks and evaluators whose verdicts hold up. In Professor Joseph Gonzalez's Sky Computing Lab, I was co-first author of Failing Tools, a benchmark of 220 paired agent tasks that measures how agents recover when tools fail at runtime, and earlier helped build ground truth for the Berkeley Function Calling Leaderboard (BFCL v3). With Dr. Yiyou Sun in Professor Dawn Song's group, I contributed to MIRAGE-Bench, a benchmark for hallucination in interactive agents, and to RL Grokking Recipe (ICLR 2026).",
  links: [
    { label: "Email", href: "mailto:jasonhuang1103@berkeley.edu" },
    { label: "GitHub", href: "https://github.com/JasonHuang1103" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jasonhuang1103/" }
  ]
};
