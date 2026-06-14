import './style.css';
import { NeonCore } from './emulator';

const core = new NeonCore();
const logConsole = document.getElementById('log-console')!;

function loop() {
  // 1. エミュレータ更新
  core.tick();

  // 2. ログの同期（HTML側に確実に表示）
  const currentLog = core.getLog();
  if (logConsole.innerText !== currentLog) {
    logConsole.innerText = currentLog;
    logConsole.scrollTop = logConsole.scrollHeight; // 自動スクロール
  }

  requestAnimationFrame(loop);
}

// 起動
loop();
