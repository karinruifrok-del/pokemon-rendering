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
  base_experience: number;
};

export type PokemonWithTypes = PokemonType &
  BattleStats & {
    height: number;
    weight: number;
    types: string[];
    abilities: string[];
    sprites: {
      front_default: string;
    };
  };
