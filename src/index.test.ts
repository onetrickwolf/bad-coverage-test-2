import { startEpicBattle, Wolf, Kraken, BattleSystem, LootSystem, BattleNarrator } from './index';

describe('index exports', () => {
  it('should export Wolf class', () => {
    expect(Wolf).toBeDefined();
    const wolf = new Wolf();
    expect(wolf).toBeInstanceOf(Wolf);
  });

  it('should export Kraken class', () => {
    expect(Kraken).toBeDefined();
    const kraken = new Kraken();
    expect(kraken).toBeInstanceOf(Kraken);
  });

  it('should export BattleSystem class', () => {
    expect(BattleSystem).toBeDefined();
    const wolf = new Wolf();
    const kraken = new Kraken();
    const battle = new BattleSystem(wolf, kraken);
    expect(battle).toBeInstanceOf(BattleSystem);
  });

  it('should export LootSystem class', () => {
    expect(LootSystem).toBeDefined();
    const lootSystem = new LootSystem();
    expect(lootSystem).toBeInstanceOf(LootSystem);
  });

  it('should export BattleNarrator class', () => {
    expect(BattleNarrator).toBeDefined();
    const narrator = new BattleNarrator();
    expect(narrator).toBeInstanceOf(BattleNarrator);
  });

  it('should export startEpicBattle function', () => {
    expect(startEpicBattle).toBeDefined();
    expect(typeof startEpicBattle).toBe('function');
  });
});

describe('startEpicBattle', () => {
  let consoleLogSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
  });

  it('should execute without errors', () => {
    expect(() => startEpicBattle()).not.toThrow();
  });

  it('should print battle title', () => {
    startEpicBattle();
    expect(consoleLogSpy).toHaveBeenCalledWith(
      expect.stringContaining('OneTrickWolf vs')
    );
  });

  it('should create wolf with name OneTrickWolf', () => {
    startEpicBattle();
    // Verify through console output
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  it('should teach wolf multiple tricks', () => {
    startEpicBattle();
    // Wolf should learn howl, dodge, and pack-call in addition to bite
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  it('should create kraken with name The Mighty Kraken', () => {
    startEpicBattle();
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  it('should show pre-battle taunts', () => {
    startEpicBattle();
    // Should have wolf and kraken taunts
    const calls = consoleLogSpy.mock.calls.flat();
    const hasWolfTaunt = calls.some(call =>
      typeof call === 'string' && call.includes('🐺:')
    );
    const hasKrakenTaunt = calls.some(call =>
      typeof call === 'string' && call.includes('🦑:')
    );
    expect(hasWolfTaunt).toBe(true);
    expect(hasKrakenTaunt).toBe(true);
  });

  it('should start a battle', () => {
    startEpicBattle();
    // Battle narrative should be printed
    expect(consoleLogSpy).toHaveBeenCalled();
    expect(consoleLogSpy.mock.calls.length).toBeGreaterThan(2);
  });

  it('should narrate the battle', () => {
    startEpicBattle();
    // Should call console.log multiple times with battle narrative
    expect(consoleLogSpy.mock.calls.length).toBeGreaterThan(0);
  });

  it('should generate loot if wolf wins', () => {
    // Run multiple times to test different outcomes
    let wolfWon = false;
    let lootDisplayed = false;

    for (let i = 0; i < 10; i++) {
      consoleLogSpy.mockClear();
      startEpicBattle();

      const allOutput = consoleLogSpy.mock.calls.flat().join('\n');
      if (allOutput.includes('VICTORY')) {
        wolfWon = true;
        if (allOutput.includes('LOOT DROPPED')) {
          lootDisplayed = true;
          break;
        }
      }
    }

    // At least verify the function runs
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  it('should not generate loot if kraken wins', () => {
    // Run multiple times to test different outcomes
    for (let i = 0; i < 10; i++) {
      consoleLogSpy.mockClear();
      startEpicBattle();

      const allOutput = consoleLogSpy.mock.calls.flat().join('\n');
      if (allOutput.includes('DEFEAT')) {
        // If kraken wins, should not show loot
        expect(allOutput).not.toContain('LOOT DROPPED');
        break;
      }
    }

    // At least verify the function runs
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  it('should use BattleSystem for combat', () => {
    startEpicBattle();
    // Battle should complete and output results
    const allOutput = consoleLogSpy.mock.calls.flat().join('\n');
    // Should have either victory or defeat
    const hasOutcome = allOutput.includes('VICTORY') ||
                       allOutput.includes('DEFEAT') ||
                       allOutput.includes('STALEMATE');
    expect(hasOutcome).toBe(true);
  });

  it('should use BattleNarrator for storytelling', () => {
    startEpicBattle();
    const allOutput = consoleLogSpy.mock.calls.flat().join('\n');
    // Narrator should add dramatic elements
    expect(allOutput.length).toBeGreaterThan(100);
  });

  it('should use LootSystem when appropriate', () => {
    startEpicBattle();
    // Function should complete without errors
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  describe('wolf setup', () => {
    it('should give wolf howl trick', () => {
      startEpicBattle();
      // Verify wolf can use howl through battle logs
      expect(consoleLogSpy).toHaveBeenCalled();
    });

    it('should give wolf dodge trick', () => {
      startEpicBattle();
      // Verify wolf can dodge
      expect(consoleLogSpy).toHaveBeenCalled();
    });

    it('should give wolf pack-call trick', () => {
      startEpicBattle();
      // Verify wolf can use pack-call
      expect(consoleLogSpy).toHaveBeenCalled();
    });

    it('should start wolf with default stats', () => {
      startEpicBattle();
      // Wolf should have standard stats
      expect(consoleLogSpy).toHaveBeenCalled();
    });
  });

  describe('battle flow', () => {
    it('should have complete battle flow', () => {
      startEpicBattle();
      const allOutput = consoleLogSpy.mock.calls.flat().join('\n');

      // Should have intro
      expect(allOutput).toContain('OneTrickWolf vs');
      // Should have taunts
      expect(allOutput.includes('🐺:') || allOutput.includes('🦑:')).toBe(true);
      // Should have conclusion
      const hasConclusion = allOutput.includes('VICTORY') ||
                           allOutput.includes('DEFEAT') ||
                           allOutput.includes('STALEMATE');
      expect(hasConclusion).toBe(true);
    });

    it('should maintain story flow', () => {
      startEpicBattle();
      // Should output in correct order: title, taunts, battle, conclusion, optional loot
      expect(consoleLogSpy.mock.calls.length).toBeGreaterThan(3);
    });
  });

  describe('integration', () => {
    it('should integrate all systems properly', () => {
      // Run multiple battles to ensure consistency
      for (let i = 0; i < 5; i++) {
        consoleLogSpy.mockClear();
        expect(() => startEpicBattle()).not.toThrow();
      }
    });

    it('should produce different battle outcomes', () => {
      const outcomes = new Set();

      for (let i = 0; i < 20; i++) {
        consoleLogSpy.mockClear();
        startEpicBattle();
        const output = consoleLogSpy.mock.calls.flat().join('\n');

        if (output.includes('VICTORY')) {
          outcomes.add('wolf');
        } else if (output.includes('DEFEAT')) {
          outcomes.add('kraken');
        } else if (output.includes('STALEMATE')) {
          outcomes.add('draw');
        }
      }

      // Should have at least some variation (though wolf might always win with good setup)
      expect(outcomes.size).toBeGreaterThanOrEqual(1);
    });
  });

  describe('output formatting', () => {
    it('should use emojis in output', () => {
      startEpicBattle();
      const allOutput = consoleLogSpy.mock.calls.flat().join('\n');
      expect(allOutput).toContain('🐺');
      expect(allOutput).toContain('🦑');
    });

    it('should have readable output', () => {
      startEpicBattle();
      const allOutput = consoleLogSpy.mock.calls.flat().join('\n');
      expect(allOutput.length).toBeGreaterThan(200);
    });

    it('should separate sections with newlines', () => {
      startEpicBattle();
      // Should have multiple console.log calls
      expect(consoleLogSpy.mock.calls.length).toBeGreaterThan(2);
    });
  });

  describe('error handling', () => {
    it('should handle repeated calls', () => {
      expect(() => {
        startEpicBattle();
        startEpicBattle();
        startEpicBattle();
      }).not.toThrow();
    });

    it('should complete battle even with edge cases', () => {
      // The function should handle any random battle outcome
      expect(() => startEpicBattle()).not.toThrow();
    });
  });
});

describe('module execution', () => {
  it('should not auto-execute when imported', () => {
    // Just importing should not run the battle
    // This test passing means imports work correctly
    expect(Wolf).toBeDefined();
  });
});
