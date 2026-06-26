import inquirer from 'inquirer';
import { openLink } from '../utils/browser.js';
import { printHeader, printSection, printKeyValue, printError, promptReturn, pause } from '../utils/ui.js';

const links = {
  github: 'https://github.com/Tusharxhub',
  portfolio: 'https://www.tushardevx01.tech',
  email: 'mailto:thetushardev0@gmail.com',
};

export async function showContact() {
  printHeader('📌', 'Contact', 'Ways to reach out');
  await pause(120);

  printSection('Direct links');
  printKeyValue('GitHub:', links.github);
  printKeyValue('Portfolio:', links.portfolio);
  printKeyValue('Email:', 'thetushardev0@gmail.com');

  console.log('');

  if (!process.stdout.isTTY || !process.stdin.isTTY) {
    await promptReturn();
    return;
  }

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'Open one in your browser?',
      choices: [
        { name: 'GitHub', value: 'github' },
        { name: 'Portfolio', value: 'portfolio' },
        { name: 'Email', value: 'email' },
        { name: 'Back', value: 'back' },
      ],
    },
  ]);

  if (action === 'back') {
    return;
  }

  const opened = await openLink(links[action]);
  if (!opened) {
    printError('Could not open the selected link in your browser.');
  }

  await promptReturn();
}
