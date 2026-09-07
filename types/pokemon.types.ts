/*Defines the structure of a Pokemon object*/
export type PokemonType = {
  id: number;
  name: string;
  image: string;
};

export type BattleStats = {
  hp: number;
  attack: number;
  defence: number;
  speed: number;
  baseExperience: number;
};
