import { BattleStats } from '@/features/pokemon/types/pokemon.types';

export default function mapBattleStats(pokemon: any): BattleStats {
  const findStat = (name: string) =>
    pokemon.stats.find((stat: any) => stat.stat.name === name)?.base_stat ?? 0;
  return {
    hp: findStat('hp'),
    attack: findStat('attack'),
    defence: findStat('defense'),
    speed: findStat('speed'),
    baseExperience: pokemon.base_experience,
  };
}
