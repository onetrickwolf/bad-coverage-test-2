import { BattleLog, BattleResult } from '../battle/BattleSystem';

export class BattleNarrator {
  private dramaticPhrases = {
    wolfAttack: [
      'With lightning speed,',
      'Summoning ancient power,',
      'Eyes gleaming in the moonlight,',
      'With a fierce growl,'
    ],
    krakenAttack: [
      'From the depths,',
      'With terrible fury,',
      'Tentacles writhing,',
      'The sea itself trembles as'
    ],
    critical: [
      'DEVASTATING!',
      'CRITICAL HIT!',
      'INCREDIBLE!',
      'MASSIVE DAMAGE!'
    ],
    dodge: [
      'narrowly escapes!',
      'gracefully evades!',
      'dodges at the last second!',
      'anticipates the attack!'
    ]
  };

  narrateBattle(result: BattleResult): string {
    const lines: string[] = [];

    lines.push(this.generateIntro());
    lines.push('');

    for (const log of result.logs) {
      lines.push(this.narrateLog(log));
    }

    lines.push('');
    lines.push(this.generateConclusion(result));

    return lines.join('\n');
  }

  private generateIntro(): string {
    return `
╔══════════════════════════════════════════╗
║     THE LEGEND OF ONETRICKWOLF           ║
║          vs THE MIGHTY KRAKEN            ║
╚══════════════════════════════════════════╝

The waves crash against the rocky shore as our hero,
OneTrickWolf, faces the ancient terror of the deep...
    `.trim();
  }

  private narrateLog(log: BattleLog): string {
    const prefix = log.actor === 'wolf'
      ? this.randomPhrase('wolfAttack')
      : this.randomPhrase('krakenAttack');

    let narration = `[Turn ${log.turn}] ${prefix} ${log.message}`;

    if (log.damage > 50) {
      narration += ` ${this.randomPhrase('critical')}`;
    }

    return narration;
  }

  private generateConclusion(result: BattleResult): string {
    if (result.winner === 'wolf') {
      return `
╔══════════════════════════════════════════╗
║              VICTORY!                    ║
╚══════════════════════════════════════════╝

After ${result.turns} grueling turns, OneTrickWolf stands victorious!
The Kraken sinks back into the depths, defeated.

Final Stats:
🐺 Wolf Health: ${result.finalWolfHealth}
🦑 Kraken Health: ${result.finalKrakenHealth}

The legend of OneTrickWolf grows...
      `.trim();
    } else if (result.winner === 'kraken') {
      return `
╔══════════════════════════════════════════╗
║              DEFEAT...                   ║
╚══════════════════════════════════════════╝

After ${result.turns} turns, the Kraken proves too powerful.
OneTrickWolf must retreat to fight another day...

Final Stats:
🐺 Wolf Health: ${result.finalWolfHealth}
🦑 Kraken Health: ${result.finalKrakenHealth}

But legends never truly die...
      `.trim();
    } else {
      return `
╔══════════════════════════════════════════╗
║              STALEMATE                   ║
╚══════════════════════════════════════════╝

After ${result.turns} exhausting turns, neither combatant can continue.
They retreat to recover for their next encounter...

Final Stats:
🐺 Wolf Health: ${result.finalWolfHealth}
🦑 Kraken Health: ${result.finalKrakenHealth}

The battle will resume another day...
      `.trim();
    }
  }

  private randomPhrase(category: keyof typeof this.dramaticPhrases): string {
    const phrases = this.dramaticPhrases[category];
    return phrases[Math.floor(Math.random() * phrases.length)];
  }

  generateTaunt(fromWolf: boolean): string {
    if (fromWolf) {
      const taunts = [
        "You call those tentacles? I've seen scarier seaweed!",
        "One trick is all I need to defeat you!",
        "The moon gives me strength! What does the ocean give you? Soggy tentacles?",
        "I've chased cats tougher than you!"
      ];
      return taunts[Math.floor(Math.random() * taunts.length)];
    } else {
      const taunts = [
        "You dare challenge the ruler of the deep?!",
        "I've dragged ships to the bottom. A wolf will be easy!",
        "The ocean's wrath knows no mercy!",
        "You're far from your pack now, little wolf..."
      ];
      return taunts[Math.floor(Math.random() * taunts.length)];
    }
  }
}
