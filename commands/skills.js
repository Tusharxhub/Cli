import { printHeader, printSection, printBullet, promptReturn, pause } from '../utils/ui.js';

export async function showSkills() {
  printHeader('⚡', 'Skills', 'Core tools and stack');
  await pause(120);

  printSection('Frontend');
  printBullet('Stack', 'Next.js, Tailwind');

  printSection('Backend');
  printBullet('Stack', 'Node.js, APIs');

  printSection('Tools');
  printBullet('Stack', 'Git, Supabase, Docker');

  await promptReturn();
}
