import { curatedRepos, type CuratedRepo } from "@/content/types";

const API_URL =
  "https://api.github.com/users/AdyShaputraa/repos?per_page=100&sort=updated";
const CACHE_KEY = "github-repos-v1";
const CACHE_TTL_MS = 30 * 60 * 1000;

export interface GithubRepo {
  name: CuratedRepo;
  url: string;
  language: string | null;
  pushedAt: string;
}

interface CacheEntry {
  savedAt: number;
  repos: GithubRepo[];
}

let memory: GithubRepo[] | null = null;
let memoryAt = 0;
let inflight: Promise<GithubRepo[] | null> | null = null;

function isCurated(name: string): name is CuratedRepo {
  return (curatedRepos as readonly string[]).includes(name);
}

function normalize(raw: unknown): GithubRepo | null {
  if (!raw || typeof raw !== "object") return null;
  const repo = raw as Record<string, unknown>;
  if (typeof repo.name !== "string" || !isCurated(repo.name)) return null;
  if (typeof repo.html_url !== "string") return null;
  if (repo.fork === true || repo.archived === true) return null;
  if (typeof repo.size === "number" && repo.size <= 0) return null;

  return {
    name: repo.name,
    url: repo.html_url,
    language: typeof repo.language === "string" ? repo.language : null,
    pushedAt: typeof repo.pushed_at === "string" ? repo.pushed_at : "",
  };
}

function order(repos: GithubRepo[]): GithubRepo[] {
  return curatedRepos
    .map((name) => repos.find((repo) => repo.name === name))
    .filter((repo): repo is GithubRepo => repo !== undefined);
}

function readCache(): CacheEntry | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as {
      savedAt?: unknown;
      repos?: unknown;
    };
    if (typeof parsed.savedAt !== "number" || !Array.isArray(parsed.repos)) {
      return null;
    }

    const stored: unknown[] = parsed.repos;
    const repos = order(
      stored
        .map((item): GithubRepo | null => {
          if (!item || typeof item !== "object") return null;
          const repo = item as Record<string, unknown>;
          if (typeof repo.name !== "string" || !isCurated(repo.name)) {
            return null;
          }
          if (typeof repo.url !== "string") return null;

          return {
            name: repo.name,
            url: repo.url,
            language: typeof repo.language === "string" ? repo.language : null,
            pushedAt: typeof repo.pushedAt === "string" ? repo.pushedAt : "",
          };
        })
        .filter((repo): repo is GithubRepo => repo !== null),
    );

    if (repos.length === 0) return null;
    return { savedAt: parsed.savedAt, repos };
  } catch {
    // Private mode and blocked storage can make localStorage throw.
    return null;
  }
}

function writeCache(repos: GithubRepo[]): void {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), repos } satisfies CacheEntry),
    );
  } catch {
    // The in-memory cache still prevents duplicate requests this session.
  }
}

async function requestRepos(): Promise<GithubRepo[] | null> {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });
    // 403 covers the unauthenticated rate limit; offline and 5xx land here too.
    if (!response.ok) return null;

    const data: unknown = await response.json();
    if (!Array.isArray(data)) return null;

    const repos = order(
      data.map(normalize).filter((repo): repo is GithubRepo => repo !== null),
    );
    return repos.length > 0 ? repos : null;
  } catch {
    return null;
  }
}

export function loadGithubRepos(): Promise<GithubRepo[] | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (memory && Date.now() - memoryAt < CACHE_TTL_MS) {
    return Promise.resolve(memory);
  }

  const cached = readCache();
  if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) {
    memory = cached.repos;
    memoryAt = cached.savedAt;
    return Promise.resolve(memory);
  }

  if (inflight) return inflight;

  inflight = requestRepos()
    .then((repos) => {
      if (repos) {
        memory = repos;
        memoryAt = Date.now();
        writeCache(repos);
        return repos;
      }
      // A stale list is still honest data when the API cannot be reached.
      if (cached) {
        memory = cached.repos;
        memoryAt = cached.savedAt;
        return cached.repos;
      }
      return null;
    })
    .catch(() => {
      if (cached) {
        memory = cached.repos;
        memoryAt = cached.savedAt;
        return cached.repos;
      }
      return null;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}
