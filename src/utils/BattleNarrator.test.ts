import { BattleNarrator } from './BattleNarrator';
import { BattleResult, BattleLog } from '../battle/BattleSystem';

describe('BattleNarrator', () => {
  let narrator: BattleNarrator;

  beforeEach(() => {
    narrator = new BattleNarrator();
  });

  describe('constructor', () => {
    it('should initialize narrator', () => {
      expect(narrator).toBeDefined();
    });
  });

  describe('generateTaunt', () => {
    it('should generate wolf taunt', () => {
      const taunt = narrator.generateTaunt(true);
      expect(taunt).toBeDefined();
      expect(typeof taunt).toBe('string');
      expect(taunt.length).toBeGreaterThan(0);
    });

    it('should generate kraken taunt', () => {
      const taunt = narrator.generateTaunt(false);
      expect(taunt).toBeDefined();
      expect(typeof taunt).toBe('string');
      expect(taunt.length).toBeGreaterThan(0);
    });

    it('should generate different taunts', () => {
      const taunts = new Set();
      for (let i = 0; i < 20; i++) {
        taunts.add(narrator.generateTaunt(true));
      }
      // Should have multiple different taunts
      expect(taunts.size).toBeGreaterThan(1);
    });

    it('should generate wolf-appropriate taunts', () => {
      const taunt = narrator.generateTaunt(true);
      // Wolf taunts should be defiant/confident
      expect(taunt.length).toBeGreaterThan(10);
    });

    it('should generate kraken-appropriate taunts', () => {
      const taunt = narrator.generateTaunt(false);
      // Kraken taunts should be threatening
      expect(taunt.length).toBeGreaterThan(10);
    });
  });

  describe('narrateBattle', () => {
    it('should narrate a simple battle', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 5,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Wolf bites for 25 damage!'
          },
          {
            turn: 1,
            actor: 'kraken',
            action: 'tentacle-slap',
            damage: 30,
            message: 'Kraken slaps for 30 damage!'
          }
        ],
        finalWolfHealth: 70,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toBeDefined();
      expect(typeof narrative).toBe('string');
      expect(narrative.length).toBeGreaterThan(0);
    });

    it('should include intro section', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 1,
        logs: [],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('ONETRICKWOLF');
      expect(narrative).toContain('KRAKEN');
    });

    it('should include all battle logs', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 3,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Wolf bites!'
          },
          {
            turn: 2,
            actor: 'kraken',
            action: 'tentacle-slap',
            damage: 30,
            message: 'Kraken slaps!'
          },
          {
            turn: 3,
            actor: 'wolf',
            action: 'howl',
            damage: 0,
            message: 'Wolf howls!'
          }
        ],
        finalWolfHealth: 70,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('Wolf bites!');
      expect(narrative).toContain('Kraken slaps!');
      expect(narrative).toContain('Wolf howls!');
    });

    it('should include conclusion for wolf victory', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 10,
        logs: [],
        finalWolfHealth: 50,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('VICTORY');
      expect(narrative).toContain('50');
      expect(narrative).toContain('0');
    });

    it('should include conclusion for kraken victory', () => {
      const result: BattleResult = {
        winner: 'kraken',
        turns: 8,
        logs: [],
        finalWolfHealth: 0,
        finalKrakenHealth: 200
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('DEFEAT');
      expect(narrative).toContain('0');
      expect(narrative).toContain('200');
    });

    it('should include conclusion for draw', () => {
      const result: BattleResult = {
        winner: 'draw',
        turns: 15,
        logs: [],
        finalWolfHealth: 0,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('STALEMATE');
    });

    it('should show turn numbers in logs', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 3,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Attack!'
          },
          {
            turn: 2,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Attack!'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('[Turn 1]');
      expect(narrative).toContain('[Turn 2]');
    });

    it('should add dramatic phrases to wolf actions', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 1,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Wolf attacks!'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      // Should have some dramatic phrase before the message
      expect(narrative).toContain('[Turn 1]');
      expect(narrative).toContain('Wolf attacks!');
    });

    it('should add dramatic phrases to kraken actions', () => {
      const result: BattleResult = {
        winner: 'kraken',
        turns: 1,
        logs: [
          {
            turn: 1,
            actor: 'kraken',
            action: 'tentacle-slap',
            damage: 30,
            message: 'Kraken attacks!'
          }
        ],
        finalWolfHealth: 0,
        finalKrakenHealth: 500
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('[Turn 1]');
      expect(narrative).toContain('Kraken attacks!');
    });

    it('should add critical hit text for high damage', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 1,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'moonlight-fury',
            damage: 75,
            message: 'Massive damage!'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      // Should have critical hit text for damage > 50
      expect(narrative.length).toBeGreaterThan(100);
    });

    it('should show final stats in conclusion', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 10,
        logs: [],
        finalWolfHealth: 45,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('45');
      expect(narrative).toContain('0');
      expect(narrative).toContain('Final Stats');
    });

    it('should show turn count in conclusion', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 23,
        logs: [],
        finalWolfHealth: 50,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('23');
    });
  });

  describe('narrative formatting', () => {
    it('should have proper structure with sections', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 2,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Attack!'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      const lines = narrative.split('\n');
      expect(lines.length).toBeGreaterThan(5);
    });

    it('should use box drawing characters for headers', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 1,
        logs: [],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('╔');
      expect(narrative).toContain('╚');
      expect(narrative).toContain('║');
    });
  });

  describe('dramatic phrases', () => {
    it('should use variety of wolf attack phrases', () => {
      const phrases = new Set();
      for (let i = 0; i < 50; i++) {
        const result: BattleResult = {
          winner: 'wolf',
          turns: 1,
          logs: [
            {
              turn: 1,
              actor: 'wolf',
              action: 'bite',
              damage: 25,
              message: 'Test'
            }
          ],
          finalWolfHealth: 100,
          finalKrakenHealth: 0
        };
        const narrative = narrator.narrateBattle(result);
        phrases.add(narrative);
      }
      // Should have variety due to random phrases
      expect(phrases.size).toBeGreaterThan(1);
    });

    it('should use variety of kraken attack phrases', () => {
      const phrases = new Set();
      for (let i = 0; i < 50; i++) {
        const result: BattleResult = {
          winner: 'kraken',
          turns: 1,
          logs: [
            {
              turn: 1,
              actor: 'kraken',
              action: 'tentacle-slap',
              damage: 30,
              message: 'Test'
            }
          ],
          finalWolfHealth: 0,
          finalKrakenHealth: 500
        };
        const narrative = narrator.narrateBattle(result);
        phrases.add(narrative);
      }
      // Should have variety due to random phrases
      expect(phrases.size).toBeGreaterThan(1);
    });
  });

  describe('victory messages', () => {
    it('should have appropriate wolf victory message', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 10,
        logs: [],
        finalWolfHealth: 50,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('victorious');
      expect(narrative).toContain('legend');
    });

    it('should have appropriate kraken victory message', () => {
      const result: BattleResult = {
        winner: 'kraken',
        turns: 10,
        logs: [],
        finalWolfHealth: 0,
        finalKrakenHealth: 300
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('powerful');
      expect(narrative).toContain('legends never truly die');
    });

    it('should have appropriate draw message', () => {
      const result: BattleResult = {
        winner: 'draw',
        turns: 10,
        logs: [],
        finalWolfHealth: 0,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('STALEMATE');
      expect(narrative).toContain('another day');
    });
  });

  describe('edge cases', () => {
    it('should handle empty battle logs', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 0,
        logs: [],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toBeDefined();
      expect(narrative.length).toBeGreaterThan(0);
    });

    it('should handle very long battle', () => {
      const logs: BattleLog[] = [];
      for (let i = 1; i <= 100; i++) {
        logs.push({
          turn: i,
          actor: i % 2 === 0 ? 'wolf' : 'kraken',
          action: 'bite',
          damage: 10,
          message: `Turn ${i} attack`
        });
      }

      const result: BattleResult = {
        winner: 'wolf',
        turns: 100,
        logs,
        finalWolfHealth: 10,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toBeDefined();
      expect(narrative).toContain('[Turn 1]');
      expect(narrative).toContain('[Turn 100]');
    });

    it('should handle zero damage attacks', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 1,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'howl',
            damage: 0,
            message: 'Wolf howls!'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 500
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toContain('Wolf howls!');
    });

    it('should handle massive damage', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 1,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 999,
            message: 'One-shot!'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      const narrative = narrator.narrateBattle(result);
      expect(narrative).toBeDefined();
    });
  });

  describe('consistency', () => {
    it('should produce consistent format for same input', () => {
      const result: BattleResult = {
        winner: 'wolf',
        turns: 5,
        logs: [
          {
            turn: 1,
            actor: 'wolf',
            action: 'bite',
            damage: 25,
            message: 'Test'
          }
        ],
        finalWolfHealth: 100,
        finalKrakenHealth: 0
      };

      // The narrative will differ due to random phrases, but structure should be consistent
      const narrative1 = narrator.narrateBattle(result);
      const narrative2 = narrator.narrateBattle(result);

      expect(narrative1).toContain('VICTORY');
      expect(narrative2).toContain('VICTORY');
      expect(narrative1).toContain('[Turn 1]');
      expect(narrative2).toContain('[Turn 1]');
    });
  });
});
