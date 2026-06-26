import axios from 'axios';

const githubClient = axios.create({
  baseURL: 'https://api.github.com',
  timeout: 10000,
  headers: {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'tushardevx01-cli',
  },
});

const cache = new Map();
const CACHE_TTL = 60_000;

export async function fetchGithubProfile(username) {
  const cached = cache.get(username);
  if (cached && Date.now() - cached.ts < CACHE_TTL) return cached.data;

  const { data } = await githubClient.get(`/users/${username}`);
  const profile = {
    publicRepos: data.public_repos,
    followers: data.followers,
    following: data.following,
  };

  cache.set(username, { data: profile, ts: Date.now() });
  return profile;
}
