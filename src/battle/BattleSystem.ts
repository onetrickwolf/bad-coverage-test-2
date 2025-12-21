import { Wolf, WolfTrick } from '../entities/Wolf';
import { Kraken, KrakenAttack } from '../entities/Kraken';

export interface BattleLog {
  turn: number;
  actor: 'wolf' | 'kraken';
  action: string;
  damage: number;
  message: string;
}

export interface BattleResult {
  winner: 'wolf' | 'kraken' | 'draw';
  turns: number;
  logs: BattleLog[];
  finalWolfHealth: number;
  finalKrakenHealth: number;
}

export class BattleSystem {
  private wolf: Wolf;
  private kraken: Kraken;
  private logs: BattleLog[] = [];
  private turn: number = 0;
  private maxTurns: number = 100;
  private wolfBlindTurns: number = 0;

  constructor(wolf: Wolf, kraken: Kraken) {
    this.wolf = wolf;
    this.kraken = kraken;
  }

  startBattle(): BattleResult {
    this.logs = [];
    this.turn = 0;

    while (this.wolf.isAlive() && this.kraken.isAlive() && this.turn < this.maxTurns) {
      this.turn++;
      this.executeWolfTurn();

      if (!this.kraken.isAlive()) break;

      this.executeKrakenTurn();
      this.kraken.tickCooldowns();
    }

    return this.generateResult();
  }

  private executeWolfTurn(): void {
    const action = this.chooseWolfAction();
    let damage = 0;
    let message = '';

    if (this.wolfBlindTurns > 0) {
      if (Math.random() < 0.5) {
        message = `${this.wolf.name} is blinded by ink and misses!`;
        this.addLog('wolf', action, 0, message);
        this.wolfBlindTurns--;
        return;
      }
      this.wolfBlindTurns--;
    }

    switch (action) {
      case 'howl':
        message = this.wolf.howl();
        break;
      case 'bite':
        damage = this.wolf.bite(this.kraken.stats.defense);
        this.kraken.takeDamage(damage);
        message = `${this.wolf.name} bites the kraken for ${damage} damage!`;
        break;
      case 'dodge':
        message = `${this.wolf.name} prepares to dodge...`;
        break;
      case 'pack-call':
        damage = this.wolf.packCall();
        if (damage > 0) {
          this.kraken.takeDamage(damage);
          message = `${this.wolf.name} calls the pack! They deal ${damage} damage!`;
        } else {
          message = `${this.wolf.name} tries to call the pack but is too tired!`;
        }
        break;
      case 'moonlight-fury':
        const result = this.wolf.moonlightFury();
        if (result.damage > 0) {
          damage = result.damage;
          this.kraken.takeDamage(damage);
          message = `${this.wolf.name} unleashes MOONLIGHT FURY! ${damage} damage and heals ${result.healing}!`;
        } else {
          message = `${this.wolf.name} tries moonlight fury but lacks energy!`;
        }
        break;
      default:
        damage = this.wolf.bite(this.kraken.stats.defense);
        this.kraken.takeDamage(damage);
        message = `${this.wolf.name} bites for ${damage} damage!`;
    }

    this.addLog('wolf', action, damage, message);
  }

  private executeKrakenTurn(): void {
    const attack = this.kraken.chooseAttack();
    let damage = 0;
    let message = '';

    // Check if kraken surfaces from being submerged
    if (this.kraken.isSubmerged && attack !== 'deep-dive') {
      damage = this.kraken.surface();
      if (damage > 0 && !this.wolf.dodge()) {
        this.wolf.takeDamage(damage);
        message = `${this.kraken.name} SURFACES with a surprise attack for ${damage} damage!`;
        this.addLog('kraken', 'surface', damage, message);
        return;
      } else if (damage > 0) {
        message = `${this.wolf.name} dodges the kraken's surprise attack!`;
        this.addLog('kraken', 'surface', 0, message);
        return;
      }
    }

    switch (attack) {
      case 'tentacle-slap':
        damage = this.kraken.tentacleSlap();
        if (!this.wolf.dodge()) {
          this.wolf.takeDamage(damage);
          message = `${this.kraken.name} slaps with tentacles for ${damage} damage!`;
        } else {
          message = `${this.wolf.name} dodges the tentacle slap!`;
          damage = 0;
        }
        break;
      case 'ink-spray':
        const inkResult = this.kraken.inkSpray();
        if (inkResult) {
          damage = inkResult.damage;
          this.wolf.takeDamage(damage);
          this.wolfBlindTurns = inkResult.blindDuration;
          message = `${this.kraken.name} sprays ink! ${damage} damage and wolf is blinded!`;
        } else {
          message = `${this.kraken.name} tries to spray ink but it's on cooldown!`;
        }
        break;
      case 'deep-dive':
        this.kraken.deepDive();
        message = `${this.kraken.name} dives deep and regenerates health!`;
        break;
      case 'whirlpool':
        damage = this.kraken.whirlpool();
        if (damage > 0) {
          this.wolf.takeDamage(damage);
          message = `${this.kraken.name} creates a WHIRLPOOL for ${damage} damage!`;
        } else {
          message = `${this.kraken.name} tries to create a whirlpool but lacks rage!`;
        }
        break;
      case 'leviathan-crush':
        damage = this.kraken.leviathanCrush();
        if (damage > 0) {
          this.wolf.takeDamage(damage);
          message = `${this.kraken.name} unleashes LEVIATHAN CRUSH for ${damage} MASSIVE damage!`;
        } else {
          message = `${this.kraken.name} isn't angry enough for leviathan crush!`;
        }
        break;
    }

    this.addLog('kraken', attack, damage, message);
  }

  private chooseWolfAction(): WolfTrick {
    // Simple AI for wolf
    if (this.wolf.stats.energy >= 30 && this.wolf.tricksLearned.includes('moonlight-fury')) {
      if (this.wolf.stats.health < this.wolf.stats.maxHealth * 0.4) {
        return 'moonlight-fury';
      }
    }

    if (!this.wolf.tricksLearned.includes('howl') && Math.random() < 0.1) {
      return 'howl';
    }

    if (this.wolf.stats.energy >= 20 && this.wolf.tricksLearned.includes('pack-call')) {
      if (Math.random() < 0.3) {
        return 'pack-call';
      }
    }

    if (this.wolf.stats.energy < 10) {
      this.wolf.rest();
      return 'bite'; // Default after rest
    }

    return 'bite';
  }

  private addLog(actor: 'wolf' | 'kraken', action: string, damage: number, message: string): void {
    this.logs.push({
      turn: this.turn,
      actor,
      action,
      damage,
      message
    });
  }

  private generateResult(): BattleResult {
    let winner: 'wolf' | 'kraken' | 'draw';

    if (!this.wolf.isAlive() && !this.kraken.isAlive()) {
      winner = 'draw';
    } else if (!this.kraken.isAlive()) {
      winner = 'wolf';
    } else if (!this.wolf.isAlive()) {
      winner = 'kraken';
    } else {
      // Max turns reached
      winner = this.wolf.stats.health > this.kraken.stats.health ? 'wolf' : 'kraken';
    }

    return {
      winner,
      turns: this.turn,
      logs: this.logs,
      finalWolfHealth: this.wolf.stats.health,
      finalKrakenHealth: this.kraken.stats.health
    };
  }

  getLogs(): BattleLog[] {
    return [...this.logs];
  }
}
