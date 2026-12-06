// Bulgot: ocena siły buildu (obrażenia na sekundę × wytrzymałość × mnożniki), wspólna dla bota i analizy kart.
import { heroStats } from '../../pl3y-server/src/games/bulgot/stats.js';
import { loadoutOf } from '../../pl3y-server/src/games/bulgot/rules.js';

export function power(run) {
  const S = heroStats(loadoutOf(run));
  const crit = Math.min(1, S.crit / 100) * (S.critMult / 100 - 1);
  const hps = S.aspd / 100;   // ciosy na sekundę
  const burn = S.burnHit ? S.atk * 0.10 * (1 + S.burnPct / 100) * Math.min(10 + S.burnMax, hps * S.burnHit / 100 * 4) * (S.pressure ? 1.4 : 1) : 0;
  const poison = S.poisonHit ? S.atk * 0.06 * (1 + S.poisonPct / 100) * Math.min(12, hps * S.poisonHit / 100 * 6) * 1.2 : 0;
  const bleed = S.bleed ? (S.bleed + S.atk * 0.08) * Math.min(3 + S.bleedMax, hps * 3) : 0;
  const frost = S.frostHit ? Math.min(1, hps * S.frostHit / 100 * 0.8) : 0;   // ułamek czasu, przez który wrogowie mają Mróz
  const cold = 1 + frost * (S.vsCold / 100 + 0.15 + (S.shatter ? 0.25 : 0) + (S.freezePct ? 0.1 : 0));
  const dps = (S.atk * hps * (1 + crit) + (S.egg ? 1.2 * S.atk / (S.egg / 10) : 0) + burn + poison + bleed) * cold + S.startBurn * S.atk * 0.05;
  const ehp = (S.maxHp * (1 + S.regen / 120)) * (1 + S.armor / 100) / (1 - Math.min(75, S.evade) / 100);
  const skills = run.skills.reduce((a, s) => a + (s.lvl >= 3 ? 0.22 : s.lvl >= 2 ? 0.16 : 0.1), 0);
  const econ = 1 + (S.coinFlat + S.bossCoins / 4 + S.freeReroll * 1.5 + S.restDisc / 2) * 0.012 + (S.noSteal ? 0.02 : 0) + S.buyDisc * 0.002;
  // Etap 2: nowe efekty przedmiotów (przybliżone mnożniki)
  const extra = (1 + S.double / 100) * (1 + S.cleave * 0.004) * (1 + (S.vsBurn ? S.vsBurn / 100 * 0.5 : 0)) * (1 + (S.burnSpread ? 0.05 : 0)) * (1 + (S.burnArmor ? 0.05 : 0)) * (1 + (S.frostWeak ? S.frostWeak / 100 * 0.25 : 0)) * (1 + (S.firstFrost ? 0.03 : 0)) * (1 + (S.surprise ? 0.07 : 0)) * (1 + (S.scare ? 0.06 : 0)) * (1 + (S.medkit ? 0.07 : 0)) * (1 + S.skillReset * 0.004);
  const legend = (1 + S.allStatus * 0.1) * (1 + (S.alphaCd ? 0.05 : 0)) * (S.planB ? 1.12 : 1) * (1 + (S.skillCrit ? 0.06 : 0)) * (1 + S.bigInterest * 0.0008);
  // Patch 1.3 „Żywioły”: przybliżona wartość statusów nowych żywiołów (średnia liczba stosów na celu z szansy przy ataku i startu walki)
  const st = (hit, max, life, start = 0) => Math.min(max, hps * hit / 100 * life + start * 0.5);
  const shockN = S.shockHit || S.startShock || S.storm ? st(S.shockHit, 8, 5, S.startShock) + (S.storm ? 1 : 0) : 0;
  const wetN = S.wetHit || S.startWet ? st(S.wetHit, 5, 6, S.startWet) : 0;
  const draftN = S.draftHit || S.startDraft || S.draftDodge ? st(S.draftHit, 5, 5, S.startDraft + S.draftDodge) : 0;
  const mudN = S.mudHit || S.startMud ? st(S.mudHit, 6, 6, S.startMud) : 0;
  const stuffN = S.stuffHit ? st(S.stuffHit, 6, 8) : 0, seedN = S.seedHit ? st(S.seedHit, 5, 6) : 0;
  const nStatus = [shockN, wetN, draftN, mudN, stuffN, seedN, S.burnHit, S.frostHit, S.poisonHit, S.bleed].filter(x => x > 0.5).length;
  const elDps = shockN * S.atk * 0.11 * (1 + S.shockPct / 100) * (1 + 0.35 * (1 + S.shockChain)) + stuffN * S.atk * 0.06 * (1 + S.stuffPct / 100)
    + S.storm / 100 * S.atk / 5 + S.gale / 100 * S.atk / 6 * 2;
  const elMul = (1 + mudN * (3 + S.mudPer) / 100 * 0.6) * (1 + seedN * (4 + S.seedPct) / 100) * (1 + S.reactPct / 100 * (nStatus >= 2 ? 0.1 : 0.03)) * (1 + S.shockThorns * 0.03 + S.mudThorns * 0.02);
  const repr = S.reprHit ? Math.min(0.35, hps * S.reprHit / 100 / Math.max(1, 3 - S.reprNeed) * 0.75) : 0;
  const elEhp = 1 / (1 - Math.min(0.5, wetN * (8 + S.wetPct) / 100) * 0.8) / (1 - Math.min(0.45, draftN * (6 + S.draftPct) / 100) * 0.8)
    * (1 + mudN * 0.015 + (S.mudArmor ? Math.min(20, mudN * 1.5) / 100 : 0)) * (1 + repr) * (1 + S.wetHeal * 0.025);
  return legend * extra * (dps + elDps) * elMul * ehp * elEhp * (1 + skills) * (S.revive ? 1.1 : 1) * (1 + S.luck * 0.004) * econ * (1 + S.frostThorns * 0.05);
}
