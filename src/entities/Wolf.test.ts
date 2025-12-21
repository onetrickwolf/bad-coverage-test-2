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

  // NOTE: Many methods are untested!
  // - howl()
  // - bite()
  // - dodge()
  // - packCall()
  // - moonlightFury()
  // - takeDamage()
  // - rest()
  // - isAlive()
  // - getStatusReport()
});
