import type { Publication } from "./types";

export const publications: Publication[] = [
  {
    title: "Failing Tools: Benchmarking LLM Agent Recovery Under Runtime Tool Failures",
    authors: ["Pohao Huang*", "Huanzhi Mao*", "Jianqi Wang*", "Yuxuan Cai", "Socrates Osorio", "Yash Agarwal", "Daud Waqas", "Joseph E. Gonzalez"],
    year: 2026,
    venue: "ARR (NAACL 2027 target)",
    kind: "Under Review"
  },
  {
    title: "RL Grokking Recipe: How Does RL Unlock and Transfer New Algorithms in LLMs?",
    authors: ["Yiyou Sun", "Yuhan Cao", "Pohao Huang", "Haoyue Bai", "Hannaneh Hajishirzi", "Nouha Dziri", "Dawn Song"],
    year: 2026,
    venue: "ICLR",
    kind: "Conference",
    links: [
      { label: "PDF", href: "https://proceedings.iclr.cc/paper_files/paper/2026/file/96842011407c2691ab4eefff48fc864d-Paper-Conference.pdf" },
      { label: "arXiv", href: "https://arxiv.org/abs/2509.21016" }
    ]
  },
  {
    title: "MIRAGE-Bench: LLM Agent is Hallucinating and Where to Find Them",
    authors: ["Weichen Zhang", "Yiyou Sun", "Pohao Huang", "Jiayue Pu", "Heyue Lin", "Dawn Song"],
    year: 2025,
    venue: "arXiv preprint",
    kind: "Preprint",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2507.21017" }
    ]
  }
];
