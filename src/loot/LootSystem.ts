import { WolfTrick } from '../entities/Wolf';

export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface LootItem {
  id: string;
  name: string;
  description: string;
  rarity: ItemRarity;
  effect: ItemEffect;
}

export interface ItemEffect {
  type: 'heal' | 'energy' | 'attack' | 'defense' | 'trick' | 'luck';
  value: number | WolfTrick;
}

export class LootSystem {
  private lootTable: LootItem[] = [
    {
      id: 'moon-shard',
      name: 'Moon Shard',
      description: 'A glowing fragment of the moon',
      rarity: 'common',
      effect: { type: 'energy', value: 10 }
    },
    {
      id: 'kraken-scale',
      name: 'Kraken Scale',
      description: 'A tough scale from the kraken',
      rarity: 'uncommon',
      effect: { type: 'defense', value: 5 }
    },
    {
      id: 'ancient-howl-scroll',
      name: 'Ancient Howl Scroll',
      description: 'Teaches the legendary howl technique',
      rarity: 'rare',
      effect: { type: 'trick', value: 'howl' }
    },
    {
      id: 'tentacle-essence',
      name: 'Tentacle Essence',
      description: 'Increases attack power permanently',
      rarity: 'rare',
      effect: { type: 'attack', value: 10 }
    },
    {
      id: 'pack-alpha-blessing',
      name: 'Pack Alpha Blessing',
      description: 'Grants the pack-call ability',
      rarity: 'epic',
      effect: { type: 'trick', value: 'pack-call' }
    },
    {
      id: 'moonlight-fury-tome',
      name: 'Moonlight Fury Tome',
      description: 'The ultimate wolf technique',
      rarity: 'legendary',
      effect: { type: 'trick', value: 'moonlight-fury' }
    },
    {
      id: 'lucky-charm',
      name: 'Lucky Charm',
      description: 'A four-leaf clover from the deep',
      rarity: 'uncommon',
      effect: { type: 'luck', value: 3 }
    },
    {
      id: 'healing-kelp',
      name: 'Healing Kelp',
      description: 'Restores health when consumed',
      rarity: 'common',
      effect: { type: 'heal', value: 25 }
    }
  ];

  generateLoot(krakenDefeated: boolean): LootItem[] {
    const loot: LootItem[] = [];
    const numItems = krakenDefeated ? Math.floor(Math.random() * 3) + 2 : 1;

    for (let i = 0; i < numItems; i++) {
      const item = this.rollForLoot(krakenDefeated);
      if (item) {
        loot.push(item);
      }
    }

    return loot;
  }

  private rollForLoot(bossKill: boolean): LootItem | null {
    const rarityRoll = Math.random() * 100;
    let targetRarity: ItemRarity;

    if (bossKill) {
      if (rarityRoll < 5) {
        targetRarity = 'legendary';
      } else if (rarityRoll < 20) {
        targetRarity = 'epic';
      } else if (rarityRoll < 45) {
        targetRarity = 'rare';
      } else if (rarityRoll < 75) {
        targetRarity = 'uncommon';
      } else {
        targetRarity = 'common';
      }
    } else {
      if (rarityRoll < 60) {
        targetRarity = 'common';
      } else if (rarityRoll < 90) {
        targetRarity = 'uncommon';
      } else {
        targetRarity = 'rare';
      }
    }

    const eligibleItems = this.lootTable.filter(item => item.rarity === targetRarity);
    if (eligibleItems.length === 0) {
      return null;
    }

    return eligibleItems[Math.floor(Math.random() * eligibleItems.length)];
  }

  getRarityColor(rarity: ItemRarity): string {
    switch (rarity) {
      case 'common':
        return '#ffffff';
      case 'uncommon':
        return '#00ff00';
      case 'rare':
        return '#0088ff';
      case 'epic':
        return '#aa00ff';
      case 'legendary':
        return '#ffaa00';
      default:
        return '#ffffff';
    }
  }

  formatLootDrop(items: LootItem[]): string {
    if (items.length === 0) {
      return 'No loot dropped!';
    }

    const lines = ['=== LOOT DROPPED ==='];
    for (const item of items) {
      const rarityTag = `[${item.rarity.toUpperCase()}]`;
      lines.push(`${rarityTag} ${item.name}`);
      lines.push(`  ${item.description}`);
    }
    lines.push('==================');

    return lines.join('\n');
  }
}
