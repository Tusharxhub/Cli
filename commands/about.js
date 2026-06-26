import { printHeader, printSection, printBullet, promptReturn, pause } from '../utils/ui.js';

export async function showAbout() {
  printHeader('🚀', 'About', 'A compact portfolio view');
  await pause(120);

  console.log('Tushar - Full Stack Developer and DevOps Engineer');
  console.log('');
  printSection('Focus');
  printBullet('Build', 'Scalable applications with clean architecture');
  printBullet('Design', 'Modern UI that stays fast and readable');
  printBullet('Delivery', 'Reliable systems with practical automation');

  await promptReturn();
}
