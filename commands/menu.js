import inquirer from 'inquirer';
import { showAbout } from './about.js';
import { showSkills } from './skills.js';
import { showGitHub } from './github.js';
import { showContact } from './contact.js';
import { printHeader, printSection, printBullet, pause } from '../utils/ui.js';

const menuChoices = [
  { name: 'About', value: 'about' },
  { name: 'Skills', value: 'skills' },
  { name: 'GitHub', value: 'github' },
  { name: 'Contact', value: 'contact' },
  { name: 'Exit', value: 'exit' },
];

const actions = {
  about: showAbout,
  skills: showSkills,
  github: showGitHub,
  contact: showContact,
};

export async function showMenu() {
  while (true) {
    printHeader('🚀', 'tushardevx01', 'Portfolio CLI');
    printSection('Quick view');
    printBullet('Role', 'Full Stack Developer and DevOps Engineer');
    printBullet('Focus', 'Scalable apps, clean UX, and practical automation');
    printBullet('Style', 'Minimal, fast, and production ready');
    console.log('');

    const { choice } = await inquirer.prompt([
      {
        type: 'list',
        name: 'choice',
        message: 'Select a section to explore',
        choices: menuChoices,
      },
    ]);

    if (choice === 'exit') return;

    await actions[choice]?.();

    await pause(150);
  }
}
