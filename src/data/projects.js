// Repos to feature, in order. The build pulls live details (stars, language,
// description) from GitHub; the fields below override or add to those.

export const featuredRepos = [
  {
    repo: "e-wallet",
    title: "E-Wallet",
    blurb:
      "A digital wallet built on Spring Boot with a dedicated add-funds microservice. Send money, receive money, and top up your balance — secured end to end with JWT auth.",
    tags: ["Spring Boot", "Java", "JWT", "Microservices", "PostgreSQL"],
  },
  {
    repo: "JobPortal",
    title: "Job Portal",
    blurb:
      "A two-sided hiring platform: recruiters post and manage jobs, candidates browse and apply. Full-stack MERN with separate frontend and backend services.",
    demo: "https://frontend-job-portal-black.vercel.app/",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    repo: "Instagram-Clone",
    title: "Instagram Clone",
    blurb:
      "A social photo-sharing app inspired by Instagram — post and share stories, like posts, and download images. Full-stack MERN with a React client and Node server.",
    demo: "https://cuvettefinalevaluationmarch.vercel.app/",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    repo: "FinalEvaluation2",
    title: "Jira Clone",
    blurb:
      "A project-management tool in the spirit of Jira — create tasks, assign them to team members, and track work across the board. Full-stack MERN app.",
    demo: "https://frontend-final-evaluation2.vercel.app/Login",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    repo: "React-Capstone-Project",
    title: "Movie Library",
    blurb:
      "A movie discovery library: browse and search films by genre, open any title, and dig into its metadata. Built with React + Vite.",
    demo: "https://react-capstone-project-black.vercel.app/",
    tags: ["React", "Vite", "JavaScript"],
  },
  {
    repo: "PocketNotesUpdated",
    title: "AI Pocket Notes",
    blurb:
      "An AI-powered, fully browser-based note-taking app — no backend. Translate notes, listen with text-to-speech, and dictate with speech-to-text.",
    demo: "https://pocketnotes-xi.vercel.app/",
    tags: ["React", "AI", "Web Speech API", "Client-side"],
  },
];

// Fallback used only if the GitHub fetch fails at build time.
export const projectFallback = {
  "e-wallet": {
    description: "Spring Boot digital wallet with an add-funds microservice.",
    language: "Java",
    stargazers_count: 0,
    html_url: "https://github.com/varunseemar/e-wallet",
  },
};
