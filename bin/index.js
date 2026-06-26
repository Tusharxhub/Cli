#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { showMenu } from '../commands/menu.js';
import { showAbout } from '../commands/about.js';
import { showSkills } from '../commands/skills.js';
import { showGitHub } from '../commands/github.js';
import { showContact } from '../commands/contact.js';
import { showHelp } from '../commands/help.js';
import { printError } from '../utils/ui.js';

const program = new Command();
const hasArguments = process.argv.slice(2).length > 0;

program
  .name('tushardevx01')
  .description('Interactive portfolio CLI for Tushar')
  .version('1.0.0');

program.addHelpCommand(false);
program.exitOverride();
program.configureOutput({
  writeErr: (str) => printError(str.trim()),
  outputError: (str, write) => write(chalk.redBright(str)),
});

program.command('about').description('Show the about section').action(showAbout);
program.command('skills').description('Show skills').action(showSkills);
program.command('github').description('Show GitHub stats').action(showGitHub);
program.command('contact').description('Show contact information').action(showContact);
program.command('help').description('Show help').action(async () => {
  await showHelp(program);
});

async function main() {
  try {
    if (!hasArguments) {
      await showMenu();
      return;
    }

    await program.parseAsync(process.argv);
  } catch (error) {
    printError(error?.message || 'An unexpected error occurred.');
    process.exitCode = 1;
  }
}

await main();
