import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["stale-note-scout"];
    this.addCommand({ id: "scan-stale-note-scout", name: scanner.command, callback: () => new Notice(reportText("stale-note-scout", scanner.run(this.app)), 12000) });
  }
}