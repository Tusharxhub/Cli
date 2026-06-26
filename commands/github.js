import ora from 'ora';
import { fetchGithubProfile } from '../utils/github.js';
import { printHeader, printSection, printKeyValue, printError, promptReturn, pause } from '../utils/ui.js';

export async function showGitHub() {
  printHeader('📌', 'GitHub', 'Live profile data');
  await pause(120);

  const spinner = ora({
    text: 'Fetching GitHub profile',
    color: 'cyan',
  }).start();

  try {
    const profile = await fetchGithubProfile('Tusharxhub');
    spinner.succeed('GitHub profile loaded');

    printSection('Live stats');

    printKeyValue('Public repos:', String(profile.publicRepos));
    printKeyValue('Followers:', String(profile.followers));
    printKeyValue('Following:', String(profile.following));

    await promptReturn();
  } catch (error) {
    spinner.fail('Could not load GitHub profile');
    const message = error?.response?.status === 404
      ? 'GitHub profile not found.'
      : 'Network error while fetching GitHub data.';
    printError(message);
    await promptReturn();
  }
}
