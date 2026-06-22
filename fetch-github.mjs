// Runs before the build (prebuild). Reads featuredRepos, fetches each repo's
// details from the GitHub API, and writes src/data/github-data.json so the
// site can bundle them statically instead of calling the API at runtime.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Lightweight reads of the data files (they're plain ESM exports).
const { featuredRepos } = await import("./src/data/projects.js");
const { profile } = await import("./src/data/profile.js");

const USER = profile.githubUsername;
const OUT = path.join(__dirname, "src", "data", "github-data.json");

// Optional: set GH_TOKEN in your environment / GitHub Action secret
// to raise the API rate limit. Not required for small builds.
const token = process.env.GH_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function fetchRepo(name) {
  const url = `https://api.github.com/repos/${USER}/${name}`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    console.warn(`  ⚠ ${name}: ${res.status} ${res.statusText} (using fallback if available)`);
    return null;
  }
  const d = await res.json();
  return {
    name: d.name,
    description: d.description,
    language: d.language,
    stars: d.stargazers_count,
    forks: d.forks_count,
    url: d.html_url,
    homepage: d.homepage,
    topics: d.topics || [],
    updated_at: d.updated_at,
  };
}

console.log(`Fetching ${featuredRepos.length} repos for @${USER}...`);
const result = {};
for (const item of featuredRepos) {
  const data = await fetchRepo(item.repo);
  if (data) result[item.repo] = data;
}

await fs.writeFile(OUT, JSON.stringify(result, null, 2));
console.log(`✓ Wrote ${Object.keys(result).length} repos → src/data/github-data.json`);
