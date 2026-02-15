import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Usage: catch <pokemon-name>");
    return;
  }

  const pokemonName = args[0];

  if (state.pokedex[pokemonName]) {
    console.log(`You have already caught ${pokemonName}!`);
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

    const catchThreshold = Math.max(
      0.3,
      Math.min(0.9, 1 - pokemon.base_experience / 600),
    );
    const randomValue = Math.random();

    if (randomValue < catchThreshold) {
      state.pokedex[pokemonName] = pokemon;
      console.log(`${pokemonName} was caught!`);
      console.log("You may now inspect it with the inspect command.");
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.log(`Error: Could not find pokemon ${pokemonName}`);
  }
}
