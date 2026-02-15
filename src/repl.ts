import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  if (!input.trim()) return [];
  return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL(state: State) {
  const { rl, commands } = state;

  rl.on("line", async (line) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);

    const command = commands[commandName];
    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.log("Error:", err);
    }

    rl.prompt();
  });

  rl.prompt();
}
