import { spawn } from 'node:child_process';

export function openLink(url) {
  try {
    const isWin = process.platform === 'win32';
    const child = spawn(
      isWin ? 'cmd' : process.platform === 'darwin' ? 'open' : 'xdg-open',
      isWin ? ['/c', 'start', '', url] : [url],
      { stdio: 'ignore', detached: true }
    );
    child.unref();
    return true;
  } catch {
    return false;
  }
}
