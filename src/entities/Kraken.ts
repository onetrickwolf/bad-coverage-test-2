export type KrakenAttack = 'tentacle-slap' | 'ink-spray' | 'deep-dive' | 'whirlpool' | 'leviathan-crush';

export interface KrakenStats {
  health: number;
  maxHealth: number;
  tentacles: number;
  maxTentacles: number;
  attack: number;
  defense: number;
  rage: number;
}

export class Kraken {
  public name: string;
  public stats: KrakenStats;
  public isSubmerged: boolean = false;
  private inkCooldown: number = 0;

  constructor(name: string = 'The Mighty Kraken') {
    this.name = name;
    this.stats = {
      health: 500,
      maxHealth: 500,
      tentacles: 8,
      maxTentacles: 8,
      attack: 40,
      defense: 20,
      rage: 0
    };
  }

  tentacleSlap(): number {
    const damage = this.stats.attack * (this.stats.tentacles / this.stats.maxTentacles);
    return Math.floor(damage);
  }

  inkSpray(): { damage: number; blindDuration: number } | null {
    if (this.inkCooldown > 0) {
      return null;
    }
    this.inkCooldown = 3;
    return {
      damage: 15,
      blindDuration: 2
    };
  }

  deepDive(): void {
    this.isSubmerged = true;
    this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 50);
  }

  surface(): number {
    if (!this.isSubmerged) {
      return 0;
    }
    this.isSubmerged = false;
    return this.stats.attack * 2; // Surprise attack damage
  }

  whirlpool(): number {
    if (this.stats.rage < 50) {
      return 0;
    }
    this.stats.rage -= 50;
    return this.stats.attack * 1.5 + this.stats.tentacles * 5;
  }

  leviathanCrush(): number {
    if (this.stats.rage < 100) {
      return 0;
    }
    this.stats.rage = 0;
    return this.stats.attack * 5;
  }

  takeDamage(amount: number): void {
    if (this.isSubmerged) {
      amount = Math.floor(amount * 0.5);
    }
    const actualDamage = Math.max(1, amount - this.stats.defense);
    this.stats.health -= actualDamage;
    this.stats.rage = Math.min(100, this.stats.rage + 10);

    // Chance to lose a tentacle on big hits
    if (actualDamage > 30 && this.stats.tentacles > 0) {
      if (Math.random() < 0.3) {
        this.stats.tentacles -= 1;
      }
    }

    if (this.stats.health <= 0) {
      this.stats.health = 0;
    }
  }

  regenerateTentacle(): boolean {
    if (this.stats.tentacles >= this.stats.maxTentacles) {
      return false;
    }
    if (this.stats.health < 100) {
      return false;
    }
    this.stats.health -= 50;
    this.stats.tentacles += 1;
    return true;
  }

  tickCooldowns(): void {
    if (this.inkCooldown > 0) {
      this.inkCooldown -= 1;
    }
  }

  isAlive(): boolean {
    return this.stats.health > 0;
  }

  isDefeated(): boolean {
    return this.stats.health <= 0 && this.stats.tentacles === 0;
  }

  chooseAttack(): KrakenAttack {
    if (this.stats.rage >= 100) {
      return 'leviathan-crush';
    }
    if (this.stats.rage >= 50 && Math.random() < 0.5) {
      return 'whirlpool';
    }
    if (this.isSubmerged) {
      return 'deep-dive'; // Will surface next turn
    }
    if (this.stats.health < this.stats.maxHealth * 0.3 && !this.isSubmerged) {
      return 'deep-dive';
    }
    if (this.inkCooldown === 0 && Math.random() < 0.3) {
      return 'ink-spray';
    }
    return 'tentacle-slap';
  }

  getStatusReport(): string {
    const healthBar = this.createBar(this.stats.health, this.stats.maxHealth);
    const rageBar = this.createBar(this.stats.rage, 100);
    const tentacleDisplay = '🦑'.repeat(this.stats.tentacles);
    return `
🦑 ${this.name} ${this.isSubmerged ? '(SUBMERGED)' : ''}
Health: ${healthBar} ${this.stats.health}/${this.stats.maxHealth}
Rage:   ${rageBar} ${this.stats.rage}/100
Tentacles: ${tentacleDisplay} (${this.stats.tentacles}/${this.stats.maxTentacles})
    `.trim();
  }

  private createBar(current: number, max: number): string {
    const percentage = current / max;
    const filled = Math.floor(percentage * 10);
    const empty = 10 - filled;
    return '[' + '█'.repeat(filled) + '░'.repeat(empty) + ']';
  }
}
