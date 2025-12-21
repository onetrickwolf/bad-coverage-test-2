import { Kraken } from './Kraken';

describe('Kraken', () => {
  it('should create a kraken with default name', () => {
    const kraken = new Kraken();
    expect(kraken.name).toBe('The Mighty Kraken');
  });

  it('should have 8 tentacles', () => {
    const kraken = new Kraken();
    expect(kraken.stats.tentacles).toBe(8);
  });

  it('should create a kraken with custom name', () => {
    const kraken = new Kraken('Test Kraken');
    expect(kraken.name).toBe('Test Kraken');
  });

  it('should have initial stats', () => {
    const kraken = new Kraken();
    expect(kraken.stats.health).toBe(500);
    expect(kraken.stats.maxHealth).toBe(500);
    expect(kraken.stats.attack).toBe(40);
    expect(kraken.stats.defense).toBe(20);
    expect(kraken.stats.rage).toBe(0);
  });

  it('should not be submerged initially', () => {
    const kraken = new Kraken();
    expect(kraken.isSubmerged).toBe(false);
  });

  describe('tentacleSlap', () => {
    it('should deal damage based on tentacle count', () => {
      const kraken = new Kraken();
      const fullDamage = kraken.tentacleSlap();
      expect(fullDamage).toBe(40);
    });

    it('should deal reduced damage with fewer tentacles', () => {
      const kraken = new Kraken();
      kraken.stats.tentacles = 4;
      const damage = kraken.tentacleSlap();
      expect(damage).toBe(20);
    });

    it('should deal 0 damage with no tentacles', () => {
      const kraken = new Kraken();
      kraken.stats.tentacles = 0;
      const damage = kraken.tentacleSlap();
      expect(damage).toBe(0);
    });
  });

  describe('inkSpray', () => {
    it('should spray ink when not on cooldown', () => {
      const kraken = new Kraken();
      const result = kraken.inkSpray();
      expect(result).not.toBeNull();
      expect(result?.damage).toBe(15);
      expect(result?.blindDuration).toBe(2);
    });

    it('should return null when on cooldown', () => {
      const kraken = new Kraken();
      kraken.inkSpray();
      const result = kraken.inkSpray();
      expect(result).toBeNull();
    });

    it('should set cooldown when used', () => {
      const kraken = new Kraken();
      kraken.inkSpray();
      expect(kraken.inkSpray()).toBeNull();
    });
  });

  describe('deepDive', () => {
    it('should set isSubmerged to true', () => {
      const kraken = new Kraken();
      kraken.deepDive();
      expect(kraken.isSubmerged).toBe(true);
    });

    it('should heal 50 health', () => {
      const kraken = new Kraken();
      kraken.stats.health = 400;
      kraken.deepDive();
      expect(kraken.stats.health).toBe(450);
    });

    it('should not exceed max health', () => {
      const kraken = new Kraken();
      kraken.stats.health = 480;
      kraken.deepDive();
      expect(kraken.stats.health).toBe(500);
    });
  });

  describe('surface', () => {
    it('should return 0 damage when not submerged', () => {
      const kraken = new Kraken();
      const damage = kraken.surface();
      expect(damage).toBe(0);
    });

    it('should deal double attack damage when submerged', () => {
      const kraken = new Kraken();
      kraken.deepDive();
      const damage = kraken.surface();
      expect(damage).toBe(80);
    });

    it('should set isSubmerged to false', () => {
      const kraken = new Kraken();
      kraken.deepDive();
      kraken.surface();
      expect(kraken.isSubmerged).toBe(false);
    });
  });

  describe('whirlpool', () => {
    it('should return 0 when rage is too low', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 40;
      const damage = kraken.whirlpool();
      expect(damage).toBe(0);
    });

    it('should deal damage and consume rage when rage >= 50', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 60;
      const damage = kraken.whirlpool();
      expect(damage).toBeGreaterThan(0);
      expect(kraken.stats.rage).toBe(10);
    });

    it('should calculate damage based on attack and tentacles', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 100;
      const damage = kraken.whirlpool();
      const expectedDamage = kraken.stats.attack * 1.5 + kraken.stats.tentacles * 5;
      expect(damage).toBe(expectedDamage);
    });
  });

  describe('leviathanCrush', () => {
    it('should return 0 when rage is too low', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 90;
      const damage = kraken.leviathanCrush();
      expect(damage).toBe(0);
    });

    it('should deal massive damage when rage >= 100', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 100;
      const damage = kraken.leviathanCrush();
      expect(damage).toBe(200);
    });

    it('should reset rage to 0', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 100;
      kraken.leviathanCrush();
      expect(kraken.stats.rage).toBe(0);
    });
  });

  describe('takeDamage', () => {
    it('should reduce health by damage minus defense', () => {
      const kraken = new Kraken();
      const initialHealth = kraken.stats.health;
      kraken.takeDamage(50);
      expect(kraken.stats.health).toBeLessThan(initialHealth);
    });

    it('should increase rage', () => {
      const kraken = new Kraken();
      kraken.takeDamage(30);
      expect(kraken.stats.rage).toBe(10);
    });

    it('should reduce damage by half when submerged', () => {
      const kraken = new Kraken();
      const kraken2 = new Kraken();
      kraken2.deepDive();

      kraken.takeDamage(60);
      kraken2.takeDamage(60);

      expect(kraken2.stats.health).toBeGreaterThan(kraken.stats.health);
    });

    it('should not exceed max rage of 100', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 95;
      kraken.takeDamage(50);
      expect(kraken.stats.rage).toBe(100);
    });

    it('should have chance to lose tentacle on big hits', () => {
      const kraken = new Kraken();
      const initialTentacles = kraken.stats.tentacles;

      // Test multiple times as it's probabilistic
      let tentacleLost = false;
      for (let i = 0; i < 50; i++) {
        const testKraken = new Kraken();
        testKraken.takeDamage(100);
        if (testKraken.stats.tentacles < initialTentacles) {
          tentacleLost = true;
          break;
        }
      }

      expect(tentacleLost).toBe(true);
    });

    it('should not go below 0 health', () => {
      const kraken = new Kraken();
      kraken.takeDamage(1000);
      expect(kraken.stats.health).toBe(0);
    });

    it('should take minimum 1 damage', () => {
      const kraken = new Kraken();
      const initialHealth = kraken.stats.health;
      kraken.takeDamage(1);
      expect(kraken.stats.health).toBeLessThan(initialHealth);
    });
  });

  describe('regenerateTentacle', () => {
    it('should return false when at max tentacles', () => {
      const kraken = new Kraken();
      const result = kraken.regenerateTentacle();
      expect(result).toBe(false);
    });

    it('should return false when health is too low', () => {
      const kraken = new Kraken();
      kraken.stats.tentacles = 6;
      kraken.stats.health = 90;
      const result = kraken.regenerateTentacle();
      expect(result).toBe(false);
    });

    it('should regenerate tentacle and cost health', () => {
      const kraken = new Kraken();
      kraken.stats.tentacles = 6;
      kraken.stats.health = 400;
      const result = kraken.regenerateTentacle();
      expect(result).toBe(true);
      expect(kraken.stats.tentacles).toBe(7);
      expect(kraken.stats.health).toBe(350);
    });
  });

  describe('tickCooldowns', () => {
    it('should reduce ink cooldown', () => {
      const kraken = new Kraken();
      kraken.inkSpray();
      kraken.tickCooldowns();
      // Cooldown should be reduced but still prevent immediate reuse
      kraken.tickCooldowns();
      kraken.tickCooldowns();
      // Now should be able to use again
      const result = kraken.inkSpray();
      expect(result).not.toBeNull();
    });

    it('should not reduce cooldown below 0', () => {
      const kraken = new Kraken();
      kraken.tickCooldowns();
      kraken.tickCooldowns();
      // Should not cause any errors
      expect(kraken.inkSpray()).not.toBeNull();
    });
  });

  describe('isAlive', () => {
    it('should return true when health is above 0', () => {
      const kraken = new Kraken();
      expect(kraken.isAlive()).toBe(true);
    });

    it('should return false when health is 0', () => {
      const kraken = new Kraken();
      kraken.stats.health = 0;
      expect(kraken.isAlive()).toBe(false);
    });
  });

  describe('isDefeated', () => {
    it('should return false when health is above 0', () => {
      const kraken = new Kraken();
      expect(kraken.isDefeated()).toBe(false);
    });

    it('should return false when health is 0 but has tentacles', () => {
      const kraken = new Kraken();
      kraken.stats.health = 0;
      expect(kraken.isDefeated()).toBe(false);
    });

    it('should return true when health is 0 and no tentacles', () => {
      const kraken = new Kraken();
      kraken.stats.health = 0;
      kraken.stats.tentacles = 0;
      expect(kraken.isDefeated()).toBe(true);
    });
  });

  describe('chooseAttack', () => {
    it('should choose leviathan-crush when rage >= 100', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 100;
      const attack = kraken.chooseAttack();
      expect(attack).toBe('leviathan-crush');
    });

    it('should prefer deep-dive when submerged', () => {
      const kraken = new Kraken();
      kraken.isSubmerged = true;
      const attack = kraken.chooseAttack();
      expect(attack).toBe('deep-dive');
    });

    it('should choose deep-dive when health is low', () => {
      const kraken = new Kraken();
      kraken.stats.health = 100;
      const attack = kraken.chooseAttack();
      expect(attack).toBe('deep-dive');
    });

    it('should choose tentacle-slap as default', () => {
      const kraken = new Kraken();
      kraken.stats.rage = 0;
      kraken.stats.health = 500;
      const attacks = [];
      for (let i = 0; i < 10; i++) {
        attacks.push(kraken.chooseAttack());
      }
      expect(attacks).toContain('tentacle-slap');
    });
  });

  describe('getStatusReport', () => {
    it('should return status string with health and rage', () => {
      const kraken = new Kraken();
      const status = kraken.getStatusReport();
      expect(status).toContain(kraken.name);
      expect(status).toContain('Health:');
      expect(status).toContain('Rage:');
      expect(status).toContain('Tentacles:');
    });

    it('should show submerged status when submerged', () => {
      const kraken = new Kraken();
      kraken.deepDive();
      const status = kraken.getStatusReport();
      expect(status).toContain('SUBMERGED');
    });

    it('should show correct tentacle count', () => {
      const kraken = new Kraken();
      kraken.stats.tentacles = 5;
      const status = kraken.getStatusReport();
      expect(status).toContain('(5/8)');
    });
  });
});
