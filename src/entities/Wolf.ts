export type WolfTrick = 'howl' | 'bite' | 'dodge' | 'pack-call' | 'moonlight-fury';

export interface WolfStats {
  health: number;
  maxHealth: number;
  energy: number;
  maxEnergy: number;
  attack: number;
  defense: number;
  luck: number;
}

export class Wolf {
  public name: string;
  public stats: WolfStats;
  public tricksLearned: WolfTrick[];
  private isEnraged: boolean = false;

  constructor(name: string = 'OneTrickWolf') {
    this.name = name;
    this.stats = {
      health: 100,
      maxHealth: 100,
      energy: 50,
      maxEnergy: 50,
      attack: 25,
      defense: 15,
      luck: 7
    };
    this.tricksLearned = ['bite']; // Start with just one trick
  }

  howl(): string {
    if (!this.tricksLearned.includes('howl')) {
      return `${this.name} hasn't learned to howl yet!`;
    }
    this.stats.attack += 5;
    this.isEnraged = true;
    return `${this.name} howls at the moon! Attack increased!`;
  }

  bite(targetDefense: number): number {
    const baseDamage = this.stats.attack;
    const enrageBonus = this.isEnraged ? 1.5 : 1;
    const damage = Math.max(1, Math.floor((baseDamage * enrageBonus) - (targetDefense * 0.5)));
    this.stats.energy -= 5;
    return damage;
  }

  dodge(): boolean {
    if (!this.tricksLearned.includes('dodge')) {
      return false;
    }
    const dodgeChance = this.stats.luck * 5;
    return Math.random() * 100 < dodgeChance;
  }

  packCall(): number {
    if (!this.tricksLearned.includes('pack-call')) {
      return 0;
    }
    if (this.stats.energy < 20) {
      return 0;
    }
    this.stats.energy -= 20;
    const packSize = Math.floor(Math.random() * 3) + 1;
    return packSize * 15; // Each pack member deals 15 damage
  }

  moonlightFury(): { damage: number; healing: number } {
    if (!this.tricksLearned.includes('moonlight-fury')) {
      return { damage: 0, healing: 0 };
    }
    if (this.stats.energy < 30) {
      return { damage: 0, healing: 0 };
    }
    this.stats.energy -= 30;
    const damage = this.stats.attack * 3;
    const healing = Math.floor(damage * 0.25);
    this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + healing);
    return { damage, healing };
  }

  learnTrick(trick: WolfTrick): boolean {
    if (this.tricksLearned.includes(trick)) {
      return false;
    }
    this.tricksLearned.push(trick);
    return true;
  }

  takeDamage(amount: number): void {
    const actualDamage = Math.max(1, amount - this.stats.defense);
    this.stats.health -= actualDamage;
    if (this.stats.health <= 0) {
      this.stats.health = 0;
    }
  }

  rest(): void {
    this.stats.energy = Math.min(this.stats.maxEnergy, this.stats.energy + 15);
    this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 5);
    this.isEnraged = false;
  }

  isAlive(): boolean {
    return this.stats.health > 0;
  }

  getStatusReport(): string {
    const healthBar = this.createBar(this.stats.health, this.stats.maxHealth);
    const energyBar = this.createBar(this.stats.energy, this.stats.maxEnergy);
    return `
🐺 ${this.name} ${this.isEnraged ? '(ENRAGED!)' : ''}
Health: ${healthBar} ${this.stats.health}/${this.stats.maxHealth}
Energy: ${energyBar} ${this.stats.energy}/${this.stats.maxEnergy}
Tricks: ${this.tricksLearned.join(', ')}
    `.trim();
  }

  private createBar(current: number, max: number): string {
    const percentage = current / max;
    const filled = Math.floor(percentage * 10);
    const empty = 10 - filled;
    return '[' + '█'.repeat(filled) + '░'.repeat(empty) + ']';
  }
}
