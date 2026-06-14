export class NeonCore {
  private memory = new WebAssembly.Memory({ initial: 8 });
  private u8 = new Uint8Array(this.memory.buffer);
  private uartPtr = 0;
  private pc = 0x80000000;

  constructor() {
    // 起動時の初期化文字列（バッファに書き込む）
    const msg = "[Neon-V] Booting Kernel...\n[Neon-V] RISC-V Core Ready.\nroot@neon-deck:/# ";
    for (let i = 0; i < msg.length; i++) this.u8[410000 + i] = msg.charCodeAt(i);
    this.uartPtr = msg.length;
  }

  public getLog(): string {
    return new TextDecoder().decode(this.u8.slice(410000, 410000 + this.uartPtr));
  }

  // 1フレームのシミュレーション（動作チェック用）
  public tick() {
    // ここで命令を実行
  }
}
