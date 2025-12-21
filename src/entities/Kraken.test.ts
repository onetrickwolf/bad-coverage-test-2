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

  // NOTE: Most methods are completely untested!
  // This is intentional for demonstrating poor coverage
});
