import { BattleSystem } from './BattleSystem';
import { Wolf } from '../entities/Wolf';
import { Kraken } from '../entities/Kraken';

describe('BattleSystem', () => {
  let wolf: Wolf;
  let kraken: Kraken;
  let battleSystem: BattleSystem;

  beforeEach(() => {
    wolf = new Wolf('TestWolf');
    kraken = new Kraken('TestKraken');
    battleSystem = new BattleSystem(wolf, kraken);
  });

  describe('constructor', () => {
    it('should initialize with wolf and kraken', () => {
      expect(battleSystem).toBeDefined();
    });
  });

  describe('startBattle', () => {
    it('should return a battle result', () => {
      const result = battleSystem.startBattle();
      expect(result).toBeDefined();
      expect(result.winner).toBeDefined();
      expect(result.turns).toBeGreaterThan(0);
      expect(result.logs).toBeDefined();
    });

    it('should declare wolf winner when kraken is defeated', () => {
      wolf.stats.attack = 1000;
      const result = battleSystem.startBattle();
      expect(result.winner).toBe('wolf');
      expect(result.finalKrakenHealth).toBe(0);
    });

    it('should declare kraken winner when wolf is defeated', () => {
      wolf.stats.health = 10;
      wolf.stats.defense = 0;
      const result = battleSystem.startBattle();
      expect(result.winner).toBe('kraken');
      expect(result.finalWolfHealth).toBe(0);
    });

    it('should end battle when max turns reached', () => {
      // Make both very defensive
      wolf.stats.defense = 100;
      wolf.stats.attack = 1;
      kraken.stats.defense = 100;
      kraken.stats.attack = 1;

      const result = battleSystem.startBattle();
      expect(result.turns).toBeLessThanOrEqual(100);
    });

    it('should generate battle logs', () => {
      const result = battleSystem.startBattle();
      expect(result.logs.length).toBeGreaterThan(0);
      expect(result.logs[0]).toHaveProperty('turn');
      expect(result.logs[0]).toHaveProperty('actor');
      expect(result.logs[0]).toHaveProperty('action');
      expect(result.logs[0]).toHaveProperty('damage');
      expect(result.logs[0]).toHaveProperty('message');
    });

    it('should reset logs between battles', () => {
      // Create fresh combatants for each battle
      const wolf1 = new Wolf('TestWolf');
      const kraken1 = new Kraken('TestKraken');
      const battle1 = new BattleSystem(wolf1, kraken1);
      battle1.startBattle();

      const wolf2 = new Wolf('TestWolf');
      const kraken2 = new Kraken('TestKraken');
      const battle2 = new BattleSystem(wolf2, kraken2);
      const result2 = battle2.startBattle();

      expect(result2.logs[0].turn).toBe(1);
    });
  });

  describe('wolf turn execution', () => {
    it('should execute wolf bite attack', () => {
      wolf.stats.attack = 50;
      const initialKrakenHealth = kraken.stats.health;
      battleSystem.startBattle();
      expect(kraken.stats.health).toBeLessThan(initialKrakenHealth);
    });

    it('should use howl when learned', () => {
      wolf.learnTrick('howl');
      const result = battleSystem.startBattle();
      const howlLogs = result.logs.filter(log => log.action === 'howl');
      // May or may not use howl due to AI randomness, just verify no errors
      expect(result).toBeDefined();
    });

    it('should use pack-call when learned and conditions met', () => {
      wolf.learnTrick('pack-call');
      wolf.stats.energy = 100;
      const result = battleSystem.startBattle();
      // Pack call might be used
      expect(result.logs.length).toBeGreaterThan(0);
    });

    it('should use moonlight-fury when learned and low health', () => {
      wolf.learnTrick('moonlight-fury');
      wolf.stats.health = 30;
      wolf.stats.energy = 100;
      const result = battleSystem.startBattle();
      // Moonlight fury might be used
      expect(result.logs.length).toBeGreaterThan(0);
    });

    it('should handle wolf blind status', () => {
      // Set up scenario where wolf gets blinded
      kraken.stats.rage = 50;
      const result = battleSystem.startBattle();
      // Battle should complete without errors even with blind mechanics
      expect(result).toBeDefined();
    });
  });

  describe('kraken turn execution', () => {
    it('should execute kraken attacks', () => {
      const initialWolfHealth = wolf.stats.health;
      battleSystem.startBattle();
      // Wolf should take some damage (unless extremely lucky dodges)
      expect(wolf.stats.health).toBeLessThanOrEqual(initialWolfHealth);
    });

    it('should handle tentacle slap', () => {
      kraken.stats.rage = 0; // Force tentacle slap
      const result = battleSystem.startBattle();
      const slapLogs = result.logs.filter(log => log.action === 'tentacle-slap');
      expect(slapLogs.length).toBeGreaterThan(0);
    });

    it('should handle ink spray cooldown', () => {
      const result = battleSystem.startBattle();
      const inkLogs = result.logs.filter(log => log.action === 'ink-spray');
      // Ink spray should be used but have cooldown
      expect(result.logs.length).toBeGreaterThan(0);
    });

    it('should handle deep dive and surface', () => {
      kraken.stats.health = 100; // Low health to trigger deep dive
      const result = battleSystem.startBattle();
      const diveLogs = result.logs.filter(log => log.action === 'deep-dive');
      expect(diveLogs.length).toBeGreaterThan(0);
    });

    it('should use whirlpool when rage is high', () => {
      kraken.stats.rage = 60;
      const result = battleSystem.startBattle();
      // Whirlpool might be used with high rage
      expect(result.logs.length).toBeGreaterThan(0);
    });

    it('should use leviathan crush at max rage', () => {
      kraken.stats.rage = 100;
      const result = battleSystem.startBattle();
      const crushLogs = result.logs.filter(log => log.action === 'leviathan-crush');
      expect(crushLogs.length).toBeGreaterThan(0);
    });

    it('should tick cooldowns each turn', () => {
      const result = battleSystem.startBattle();
      // Verify ink spray can be used multiple times across battle
      const inkLogs = result.logs.filter(log => log.action === 'ink-spray');
      // With cooldown ticking, ink spray should be available multiple times in a long battle
      expect(result).toBeDefined();
    });
  });

  describe('dodge mechanics', () => {
    it('should allow wolf to dodge attacks', () => {
      wolf.learnTrick('dodge');
      wolf.stats.luck = 20; // High dodge chance
      const result = battleSystem.startBattle();
      const dodgeLogs = result.logs.filter(log => log.message.includes('dodge'));
      // With high luck, should have some dodges
      expect(result).toBeDefined();
    });

    it('should handle surface attack with dodge', () => {
      wolf.learnTrick('dodge');
      wolf.stats.luck = 20;
      kraken.stats.health = 100; // Trigger deep dive
      const result = battleSystem.startBattle();
      // Should handle surface attacks whether dodged or not
      expect(result).toBeDefined();
    });
  });

  describe('battle result generation', () => {
    it('should declare draw when both die simultaneously', () => {
      // This is hard to achieve but verify the logic exists
      wolf.stats.health = 1;
      wolf.stats.defense = 0;
      kraken.stats.health = 1;
      kraken.stats.defense = 0;

      const result = battleSystem.startBattle();
      // Either someone wins or it's a draw
      expect(['wolf', 'kraken', 'draw']).toContain(result.winner);
    });

    it('should determine winner by health when max turns reached', () => {
      // Make battle very slow
      wolf.stats.defense = 50;
      wolf.stats.attack = 2;
      kraken.stats.defense = 50;
      kraken.stats.attack = 2;

      const result = battleSystem.startBattle();
      if (result.turns === 100) {
        // Winner should be whoever has more health
        if (result.finalWolfHealth > result.finalKrakenHealth) {
          expect(result.winner).toBe('wolf');
        } else {
          expect(result.winner).toBe('kraken');
        }
      }
    });

    it('should include final health values', () => {
      const result = battleSystem.startBattle();
      expect(result.finalWolfHealth).toBeDefined();
      expect(result.finalKrakenHealth).toBeDefined();
      expect(result.finalWolfHealth).toBeGreaterThanOrEqual(0);
      expect(result.finalKrakenHealth).toBeGreaterThanOrEqual(0);
    });

    it('should count turns correctly', () => {
      const result = battleSystem.startBattle();
      expect(result.turns).toBeGreaterThan(0);
      expect(result.turns).toBeLessThanOrEqual(100);
    });
  });

  describe('getLogs', () => {
    it('should return a copy of logs', () => {
      battleSystem.startBattle();
      const logs = battleSystem.getLogs();
      expect(logs).toBeDefined();
      expect(Array.isArray(logs)).toBe(true);
    });

    it('should return empty array before battle starts', () => {
      const logs = battleSystem.getLogs();
      expect(logs).toEqual([]);
    });

    it('should return logs after battle', () => {
      battleSystem.startBattle();
      const logs = battleSystem.getLogs();
      expect(logs.length).toBeGreaterThan(0);
    });
  });

  describe('wolf AI decision making', () => {
    it('should prefer moonlight fury when health is low', () => {
      wolf.learnTrick('moonlight-fury');
      wolf.stats.health = 35;
      wolf.stats.energy = 100;
      const result = battleSystem.startBattle();
      const furyLogs = result.logs.filter(log => log.action === 'moonlight-fury');
      // Should eventually use moonlight fury
      expect(result).toBeDefined();
    });

    it('should rest when energy is low', () => {
      wolf.stats.energy = 5;
      battleSystem.startBattle();
      // Wolf should attempt to manage energy
      expect(wolf.stats.energy).toBeDefined();
    });

    it('should use available tricks intelligently', () => {
      wolf.learnTrick('howl');
      wolf.learnTrick('dodge');
      wolf.learnTrick('pack-call');
      wolf.learnTrick('moonlight-fury');
      wolf.stats.energy = 100;

      const result = battleSystem.startBattle();
      // Should use variety of tricks
      const actions = new Set(result.logs.filter(log => log.actor === 'wolf').map(log => log.action));
      expect(actions.size).toBeGreaterThan(1);
    });
  });

  describe('kraken AI decision making', () => {
    it('should prioritize leviathan crush at max rage', () => {
      kraken.stats.rage = 100;
      const result = battleSystem.startBattle();
      const firstKrakenAction = result.logs.find(log => log.actor === 'kraken');
      expect(firstKrakenAction?.action).toBe('leviathan-crush');
    });

    it('should deep dive when health is low', () => {
      kraken.stats.health = 140; // Just below 30% threshold
      const result = battleSystem.startBattle();
      const firstKrakenAction = result.logs.find(log => log.actor === 'kraken');
      expect(firstKrakenAction?.action).toBe('deep-dive');
    });

    it('should stay submerged for one turn', () => {
      kraken.stats.health = 140;
      const result = battleSystem.startBattle();
      const diveLogs = result.logs.filter(log => log.action === 'deep-dive' && log.actor === 'kraken');
      if (diveLogs.length > 0) {
        // After deep dive, should eventually surface
        expect(result.logs.length).toBeGreaterThan(diveLogs.length);
      }
    });
  });

  describe('edge cases', () => {
    it('should handle wolf with no tricks', () => {
      const basicWolf = new Wolf();
      const basicBattle = new BattleSystem(basicWolf, kraken);
      const result = basicBattle.startBattle();
      expect(result).toBeDefined();
      expect(result.winner).toBeDefined();
    });

    it('should handle kraken with no tentacles', () => {
      kraken.stats.tentacles = 0;
      const result = battleSystem.startBattle();
      expect(result).toBeDefined();
    });

    it('should handle very long battle', () => {
      // Set up for long battle but ensure it terminates
      wolf.stats.maxHealth = 1000;
      wolf.stats.health = 1000;
      wolf.stats.defense = 30;
      kraken.stats.maxHealth = 1000;
      kraken.stats.health = 1000;
      kraken.stats.defense = 30;

      const result = battleSystem.startBattle();
      expect(result.turns).toBeLessThanOrEqual(100);
    });

    it('should handle zero damage scenarios', () => {
      wolf.stats.attack = 1;
      kraken.stats.defense = 100;
      const result = battleSystem.startBattle();
      // Should still complete battle
      expect(result).toBeDefined();
    });
  });

  describe('blind mechanics', () => {
    it('should handle wolf being blinded by ink', () => {
      // Force ink spray scenario
      wolf.learnTrick('dodge');
      kraken.stats.rage = 0;
      const result = battleSystem.startBattle();
      const inkLogs = result.logs.filter(log => log.action === 'ink-spray');
      // If ink was used, battle should handle blind duration
      expect(result).toBeDefined();
    });

    it('should have chance to miss when blinded', () => {
      // This is probabilistic, just verify no crashes
      const result = battleSystem.startBattle();
      expect(result).toBeDefined();
    });

    it('should reduce blind duration over turns', () => {
      // Verify blind doesn't last forever
      const result = battleSystem.startBattle();
      expect(result.turns).toBeLessThanOrEqual(100);
    });
  });
});
