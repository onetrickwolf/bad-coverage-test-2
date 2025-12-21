import { LootSystem, ItemRarity } from './LootSystem';

describe('LootSystem', () => {
  let lootSystem: LootSystem;

  beforeEach(() => {
    lootSystem = new LootSystem();
  });

  describe('constructor', () => {
    it('should initialize with loot table', () => {
      expect(lootSystem).toBeDefined();
    });
  });

  describe('generateLoot', () => {
    it('should generate loot when kraken defeated', () => {
      const loot = lootSystem.generateLoot(true);
      expect(loot).toBeDefined();
      expect(Array.isArray(loot)).toBe(true);
    });

    it('should generate more items for boss kill', () => {
      const loot = lootSystem.generateLoot(true);
      // Should get 2-4 items for boss kill
      expect(loot.length).toBeGreaterThanOrEqual(2);
      expect(loot.length).toBeLessThanOrEqual(4);
    });

    it('should generate fewer items for non-boss', () => {
      const loot = lootSystem.generateLoot(false);
      // Should get exactly 1 item for non-boss
      expect(loot.length).toBe(1);
    });

    it('should generate items with valid properties', () => {
      const loot = lootSystem.generateLoot(true);
      loot.forEach(item => {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('name');
        expect(item).toHaveProperty('description');
        expect(item).toHaveProperty('rarity');
        expect(item).toHaveProperty('effect');
        expect(item.effect).toHaveProperty('type');
        expect(item.effect).toHaveProperty('value');
      });
    });

    it('should have higher chance for rare items on boss kill', () => {
      const rarityCount: { [key: string]: number } = {};

      // Generate lots of loot to test distribution
      for (let i = 0; i < 100; i++) {
        const loot = lootSystem.generateLoot(true);
        loot.forEach(item => {
          rarityCount[item.rarity] = (rarityCount[item.rarity] || 0) + 1;
        });
      }

      // Boss kills should have some epic or legendary items
      const hasRareItems = rarityCount['epic'] > 0 || rarityCount['legendary'] > 0;
      expect(hasRareItems).toBe(true);
    });

    it('should mostly give common/uncommon for non-boss', () => {
      const rarityCount: { [key: string]: number } = {};

      // Generate lots of loot
      for (let i = 0; i < 100; i++) {
        const loot = lootSystem.generateLoot(false);
        loot.forEach(item => {
          rarityCount[item.rarity] = (rarityCount[item.rarity] || 0) + 1;
        });
      }

      // Should be mostly common/uncommon/rare, very few legendaries
      const commonItems = (rarityCount['common'] || 0) + (rarityCount['uncommon'] || 0);
      expect(commonItems).toBeGreaterThan(0);
    });
  });

  describe('getRarityColor', () => {
    it('should return white for common', () => {
      const color = lootSystem.getRarityColor('common');
      expect(color).toBe('#ffffff');
    });

    it('should return green for uncommon', () => {
      const color = lootSystem.getRarityColor('uncommon');
      expect(color).toBe('#00ff00');
    });

    it('should return blue for rare', () => {
      const color = lootSystem.getRarityColor('rare');
      expect(color).toBe('#0088ff');
    });

    it('should return purple for epic', () => {
      const color = lootSystem.getRarityColor('epic');
      expect(color).toBe('#aa00ff');
    });

    it('should return orange for legendary', () => {
      const color = lootSystem.getRarityColor('legendary');
      expect(color).toBe('#ffaa00');
    });

    it('should return white for unknown rarity', () => {
      const color = lootSystem.getRarityColor('unknown' as ItemRarity);
      expect(color).toBe('#ffffff');
    });
  });

  describe('formatLootDrop', () => {
    it('should format empty loot array', () => {
      const formatted = lootSystem.formatLootDrop([]);
      expect(formatted).toBe('No loot dropped!');
    });

    it('should format single item', () => {
      const loot = lootSystem.generateLoot(false);
      const formatted = lootSystem.formatLootDrop(loot);
      expect(formatted).toContain('LOOT DROPPED');
      expect(formatted).toContain(loot[0].name);
      expect(formatted).toContain(loot[0].description);
    });

    it('should format multiple items', () => {
      const loot = lootSystem.generateLoot(true);
      const formatted = lootSystem.formatLootDrop(loot);
      expect(formatted).toContain('LOOT DROPPED');
      loot.forEach(item => {
        expect(formatted).toContain(item.name);
      });
    });

    it('should include rarity tags', () => {
      const loot = lootSystem.generateLoot(true);
      const formatted = lootSystem.formatLootDrop(loot);
      loot.forEach(item => {
        expect(formatted).toContain(`[${item.rarity.toUpperCase()}]`);
      });
    });

    it('should include item descriptions', () => {
      const loot = lootSystem.generateLoot(true);
      const formatted = lootSystem.formatLootDrop(loot);
      loot.forEach(item => {
        expect(formatted).toContain(item.description);
      });
    });

    it('should have proper formatting with borders', () => {
      const loot = lootSystem.generateLoot(true);
      const formatted = lootSystem.formatLootDrop(loot);
      expect(formatted).toContain('===');
      expect(formatted.startsWith('===')).toBe(true);
      expect(formatted.endsWith('===')).toBe(true);
    });
  });

  describe('loot table items', () => {
    it('should contain moon shard', () => {
      const loot = [];
      // Generate many items to find specific ones
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(false));
      }
      const hasMoonShard = loot.some(item => item.id === 'moon-shard');
      expect(hasMoonShard).toBe(true);
    });

    it('should contain kraken scale', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(false));
      }
      const hasKrakenScale = loot.some(item => item.id === 'kraken-scale');
      expect(hasKrakenScale).toBe(true);
    });

    it('should contain healing kelp', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(false));
      }
      const hasHealingKelp = loot.some(item => item.id === 'healing-kelp');
      expect(hasHealingKelp).toBe(true);
    });

    it('should have items with heal effect type', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasHealEffect = loot.some(item => item.effect.type === 'heal');
      expect(hasHealEffect).toBe(true);
    });

    it('should have items with energy effect type', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasEnergyEffect = loot.some(item => item.effect.type === 'energy');
      expect(hasEnergyEffect).toBe(true);
    });

    it('should have items with attack effect type', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasAttackEffect = loot.some(item => item.effect.type === 'attack');
      expect(hasAttackEffect).toBe(true);
    });

    it('should have items with defense effect type', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasDefenseEffect = loot.some(item => item.effect.type === 'defense');
      expect(hasDefenseEffect).toBe(true);
    });

    it('should have items with trick effect type', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasTrickEffect = loot.some(item => item.effect.type === 'trick');
      expect(hasTrickEffect).toBe(true);
    });

    it('should have items with luck effect type', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasLuckEffect = loot.some(item => item.effect.type === 'luck');
      expect(hasLuckEffect).toBe(true);
    });
  });

  describe('legendary items', () => {
    it('should have chance to drop legendary items from boss', () => {
      const loot = [];
      // Generate lots of boss loot
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasLegendary = loot.some(item => item.rarity === 'legendary');
      expect(hasLegendary).toBe(true);
    });

    it('should rarely drop legendary from non-boss', () => {
      const loot = [];
      // Generate lots of non-boss loot
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(false));
      }
      // Should have very few or no legendaries
      const legendaryCount = loot.filter(item => item.rarity === 'legendary').length;
      expect(legendaryCount).toBe(0);
    });

    it('should contain moonlight fury tome', () => {
      const loot = [];
      for (let i = 0; i < 300; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasMoonlightFury = loot.some(item => item.id === 'moonlight-fury-tome');
      expect(hasMoonlightFury).toBe(true);
    });
  });

  describe('rarity distribution', () => {
    it('should respect boss loot rarity distribution', () => {
      const rarityCount: { [key: string]: number } = {
        common: 0,
        uncommon: 0,
        rare: 0,
        epic: 0,
        legendary: 0
      };

      // Generate large sample
      for (let i = 0; i < 1000; i++) {
        const loot = lootSystem.generateLoot(true);
        loot.forEach(item => {
          rarityCount[item.rarity]++;
        });
      }

      // Common should be most frequent
      expect(rarityCount['common']).toBeGreaterThan(0);
      // Should have some of each rarity
      expect(rarityCount['uncommon']).toBeGreaterThan(0);
      expect(rarityCount['rare']).toBeGreaterThan(0);
      expect(rarityCount['epic']).toBeGreaterThan(0);
      expect(rarityCount['legendary']).toBeGreaterThan(0);
    });

    it('should respect non-boss loot rarity distribution', () => {
      const rarityCount: { [key: string]: number } = {
        common: 0,
        uncommon: 0,
        rare: 0,
        epic: 0,
        legendary: 0
      };

      // Generate large sample
      for (let i = 0; i < 1000; i++) {
        const loot = lootSystem.generateLoot(false);
        loot.forEach(item => {
          rarityCount[item.rarity]++;
        });
      }

      // Common should be most frequent
      expect(rarityCount['common']).toBeGreaterThan(rarityCount['rare']);
      // Should have no epic or legendary
      expect(rarityCount['epic']).toBe(0);
      expect(rarityCount['legendary']).toBe(0);
    });
  });

  describe('trick loot items', () => {
    it('should have ancient howl scroll', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasScroll = loot.some(item => item.id === 'ancient-howl-scroll');
      expect(hasScroll).toBe(true);
    });

    it('should have pack alpha blessing', () => {
      const loot = [];
      for (let i = 0; i < 200; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const hasBlessing = loot.some(item => item.id === 'pack-alpha-blessing');
      expect(hasBlessing).toBe(true);
    });

    it('should have correct trick values', () => {
      const loot = [];
      for (let i = 0; i < 300; i++) {
        loot.push(...lootSystem.generateLoot(true));
      }
      const trickItems = loot.filter(item => item.effect.type === 'trick');
      expect(trickItems.length).toBeGreaterThan(0);

      const validTricks = ['howl', 'bite', 'dodge', 'pack-call', 'moonlight-fury'];
      trickItems.forEach(item => {
        expect(validTricks).toContain(item.effect.value);
      });
    });
  });
});
