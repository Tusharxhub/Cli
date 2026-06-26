import { printHeader, printSection, printBullet, promptReturn } from '../utils/ui.js';

export function showHelp(program) {
  printHeader('⚡', 'Help', 'Available commands');
  printSection('Commands');
  printBullet('about', 'Show the intro and focus areas');
  printBullet('skills', 'Show the current stack');
  printBullet('github', 'Fetch live GitHub stats');
  printBullet('contact', 'Show links and open them in browser');
  printBullet('help', 'Show this reference');

  console.log('');
  console.log(program.helpInformation());

  return promptReturn();
}
