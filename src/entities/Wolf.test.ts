import { Wolf } from './Wolf';

describe('Wolf', () => {
  it('should create a wolf with default name', () => {
    const wolf = new Wolf();
    expect(wolf.name).toBe('OneTrickWolf');
  });

  it('should create a wolf with custom name', () => {
    const wolf = new Wolf('TestWolf');
    expect(wolf.name).toBe('TestWolf');
  });

  it('should have initial stats', () => {
    const wolf = new Wolf();
    expect(wolf.stats.health).toBe(100);
    expect(wolf.stats.maxHealth).toBe(100);
  });

  it('should start with bite trick', () => {
    const wolf = new Wolf();
    expect(wolf.tricksLearned).toContain('bite');
  });

  describe('howl', () => {
    it('should increase attack when howl is learned', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      const initialAttack = wolf.stats.attack;
      const result = wolf.howl();
      expect(wolf.stats.attack).toBe(initialAttack + 5);
      expect(result).toContain('Attack increased');
    });

    it('should set isEnraged to true', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      wolf.howl();
      // Test enrage effect through bite damage
      const damage = wolf.bite(0);
      expect(damage).toBeGreaterThan(wolf.stats.attack);
    });

    it('should return message when howl not learned', () => {
      const wolf = new Wolf();
      const result = wolf.howl();
      expect(result).toContain("hasn't learned to howl");
    });
  });

  describe('bite', () => {
    it('should deal damage based on attack and target defense', () => {
      const wolf = new Wolf();
      const damage = wolf.bite(10);
      expect(damage).toBeGreaterThan(0);
    });

    it('should reduce energy by 5', () => {
      const wolf = new Wolf();
      const initialEnergy = wolf.stats.energy;
      wolf.bite(0);
      expect(wolf.stats.energy).toBe(initialEnergy - 5);
    });

    it('should deal increased damage when enraged', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      const normalDamage = wolf.bite(0);

      const wolf2 = new Wolf();
      wolf2.learnTrick('howl');
      wolf2.howl();
      const enragedDamage = wolf2.bite(0);

      expect(enragedDamage).toBeGreaterThan(normalDamage);
    });

    it('should deal minimum 1 damage', () => {
      const wolf = new Wolf();
      const damage = wolf.bite(1000);
      expect(damage).toBe(1);
    });
  });

  describe('dodge', () => {
    it('should return false when dodge not learned', () => {
      const wolf = new Wolf();
      const result = wolf.dodge();
      expect(result).toBe(false);
    });

    it('should have chance to dodge when learned', () => {
      const wolf = new Wolf();
      wolf.learnTrick('dodge');

      // Test multiple times to verify it can return both true and false
      const results = [];
      for (let i = 0; i < 100; i++) {
        results.push(wolf.dodge());
      }

      // With luck of 7, dodge chance is 35%, so we should have some successes and failures
      expect(results).toContain(true);
      expect(results).toContain(false);
    });
  });

  describe('packCall', () => {
    it('should return 0 when pack-call not learned', () => {
      const wolf = new Wolf();
      const damage = wolf.packCall();
      expect(damage).toBe(0);
    });

    it('should return 0 when energy is too low', () => {
      const wolf = new Wolf();
      wolf.learnTrick('pack-call');
      wolf.stats.energy = 10;
      const damage = wolf.packCall();
      expect(damage).toBe(0);
    });

    it('should deal damage and consume energy when conditions met', () => {
      const wolf = new Wolf();
      wolf.learnTrick('pack-call');
      const initialEnergy = wolf.stats.energy;
      const damage = wolf.packCall();

      expect(damage).toBeGreaterThan(0);
      expect(wolf.stats.energy).toBe(initialEnergy - 20);
      expect(damage % 15).toBe(0); // Damage should be multiple of 15
    });
  });

  describe('moonlightFury', () => {
    it('should return 0 damage when not learned', () => {
      const wolf = new Wolf();
      const result = wolf.moonlightFury();
      expect(result.damage).toBe(0);
      expect(result.healing).toBe(0);
    });

    it('should return 0 damage when energy too low', () => {
      const wolf = new Wolf();
      wolf.learnTrick('moonlight-fury');
      wolf.stats.energy = 20;
      const result = wolf.moonlightFury();
      expect(result.damage).toBe(0);
      expect(result.healing).toBe(0);
    });

    it('should deal damage, heal, and consume energy when conditions met', () => {
      const wolf = new Wolf();
      wolf.learnTrick('moonlight-fury');
      wolf.stats.health = 50;
      const initialEnergy = wolf.stats.energy;
      const initialHealth = wolf.stats.health;

      const result = wolf.moonlightFury();

      expect(result.damage).toBe(wolf.stats.attack * 3);
      expect(result.healing).toBeGreaterThan(0);
      expect(wolf.stats.energy).toBe(initialEnergy - 30);
      expect(wolf.stats.health).toBeGreaterThan(initialHealth);
    });

    it('should not exceed max health when healing', () => {
      const wolf = new Wolf();
      wolf.learnTrick('moonlight-fury');
      wolf.stats.health = 95;

      wolf.moonlightFury();

      expect(wolf.stats.health).toBeLessThanOrEqual(wolf.stats.maxHealth);
    });
  });

  describe('learnTrick', () => {
    it('should learn a new trick', () => {
      const wolf = new Wolf();
      const result = wolf.learnTrick('howl');
      expect(result).toBe(true);
      expect(wolf.tricksLearned).toContain('howl');
    });

    it('should return false when trick already learned', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      const result = wolf.learnTrick('howl');
      expect(result).toBe(false);
    });
  });

  describe('takeDamage', () => {
    it('should reduce health by damage minus defense', () => {
      const wolf = new Wolf();
      const initialHealth = wolf.stats.health;
      wolf.takeDamage(30);
      expect(wolf.stats.health).toBeLessThan(initialHealth);
    });

    it('should take minimum 1 damage', () => {
      const wolf = new Wolf();
      const initialHealth = wolf.stats.health;
      wolf.takeDamage(1);
      expect(wolf.stats.health).toBe(initialHealth - 1);
    });

    it('should not go below 0 health', () => {
      const wolf = new Wolf();
      wolf.takeDamage(1000);
      expect(wolf.stats.health).toBe(0);
    });
  });

  describe('rest', () => {
    it('should restore energy', () => {
      const wolf = new Wolf();
      wolf.stats.energy = 10;
      wolf.rest();
      expect(wolf.stats.energy).toBe(25);
    });

    it('should restore health', () => {
      const wolf = new Wolf();
      wolf.stats.health = 50;
      wolf.rest();
      expect(wolf.stats.health).toBe(55);
    });

    it('should not exceed max energy', () => {
      const wolf = new Wolf();
      wolf.stats.energy = 45;
      wolf.rest();
      expect(wolf.stats.energy).toBe(wolf.stats.maxEnergy);
    });

    it('should not exceed max health', () => {
      const wolf = new Wolf();
      wolf.stats.health = 98;
      wolf.rest();
      expect(wolf.stats.health).toBe(wolf.stats.maxHealth);
    });

    it('should remove enraged status', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      wolf.howl();
      wolf.rest();
      // Test that enrage is removed by checking bite damage
      const damage = wolf.bite(0);
      expect(damage).toBeLessThan(wolf.stats.attack * 1.5);
    });
  });

  describe('isAlive', () => {
    it('should return true when health is above 0', () => {
      const wolf = new Wolf();
      expect(wolf.isAlive()).toBe(true);
    });

    it('should return false when health is 0', () => {
      const wolf = new Wolf();
      wolf.stats.health = 0;
      expect(wolf.isAlive()).toBe(false);
    });

    it('should return false when health is negative', () => {
      const wolf = new Wolf();
      wolf.takeDamage(1000);
      expect(wolf.isAlive()).toBe(false);
    });
  });

  describe('getStatusReport', () => {
    it('should return status string with health and energy', () => {
      const wolf = new Wolf();
      const status = wolf.getStatusReport();
      expect(status).toContain(wolf.name);
      expect(status).toContain('Health:');
      expect(status).toContain('Energy:');
      expect(status).toContain('Tricks:');
    });

    it('should show enraged status when enraged', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      wolf.howl();
      const status = wolf.getStatusReport();
      expect(status).toContain('ENRAGED');
    });

    it('should show all learned tricks', () => {
      const wolf = new Wolf();
      wolf.learnTrick('howl');
      wolf.learnTrick('dodge');
      const status = wolf.getStatusReport();
      expect(status).toContain('bite');
      expect(status).toContain('howl');
      expect(status).toContain('dodge');
    });
  });
});
