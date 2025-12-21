import { Wolf } from './entities/Wolf';
import { Kraken } from './entities/Kraken';
import { BattleSystem } from './battle/BattleSystem';
import { LootSystem } from './loot/LootSystem';
import { BattleNarrator } from './utils/BattleNarrator';

export function startEpicBattle(): void {
  console.log('🐺 OneTrickWolf vs 🦑 The Mighty Kraken\n');

  // Create our hero
  const wolf = new Wolf('OneTrickWolf');
  wolf.learnTrick('howl');
  wolf.learnTrick('dodge');
  wolf.learnTrick('pack-call');

  // Create the boss
  const kraken = new Kraken('The Mighty Kraken');

  // Initialize systems
  const battleSystem = new BattleSystem(wolf, kraken);
  const narrator = new BattleNarrator();
  const lootSystem = new LootSystem();

  // Show pre-battle taunts
  console.log(`🐺: "${narrator.generateTaunt(true)}"`);
  console.log(`🦑: "${narrator.generateTaunt(false)}"\n`);

  // Fight!
  const result = battleSystem.startBattle();

  // Narrate the battle
  console.log(narrator.narrateBattle(result));

  // Generate loot if wolf won
  if (result.winner === 'wolf') {
    const loot = lootSystem.generateLoot(true);
    console.log('\n' + lootSystem.formatLootDrop(loot));
  }
}

export { Wolf } from './entities/Wolf';
export { Kraken } from './entities/Kraken';
export { BattleSystem } from './battle/BattleSystem';
export { LootSystem } from './loot/LootSystem';
export { BattleNarrator } from './utils/BattleNarrator';

// Run if executed directly
if (require.main === module) {
  startEpicBattle();
}
