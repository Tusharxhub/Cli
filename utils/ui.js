import chalk from 'chalk';
import inquirer from 'inquirer';

const WIDTH = 54;
const DIVIDER = chalk.gray('─'.repeat(WIDTH));

export function clearScreen() {
  if (process.stdout.isTTY) {
    process.stdout.write('\x1Bc');
  }
}

export function printHeader(icon, title, subtitle) {
  clearScreen();
  console.log('');
  console.log(chalk.bold.cyan(`${icon} ${title}`));
  if (subtitle) {
    console.log(chalk.gray(subtitle));
  }
  console.log(DIVIDER);
}

export function printSection(title) {
  console.log('');
  console.log(chalk.bold.yellow(title));
  console.log(chalk.gray('─'.repeat(Math.max(title.length, 14))));
}

export function printKeyValue(label, value) {
  console.log(`${chalk.gray('  ·')} ${chalk.white(label)} ${chalk.cyan(value)}`);
}

export function printBullet(label, value) {
  console.log(`${chalk.gray('  •')} ${chalk.white(label)} ${chalk.cyan(value)}`);
}

export function printDivider() {
  console.log(DIVIDER);
}

export function printError(message) {
  console.error(chalk.redBright(`⚠ ${message}`));
}

export async function pause(ms = 250) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function promptReturn(message = 'Press Enter to return to the menu') {
  if (!process.stdin.isTTY) {
    return;
  }

  await inquirer.prompt([
    {
      type: 'input',
      name: 'continue',
      message,
      prefix: '',
      suffix: '',
    },
  ]);
}
