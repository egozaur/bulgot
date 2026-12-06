# Bulgot: aktualny stan balansu (punkt odniesienia)

**Aktualny stan: Patch 1.3, `RUN_V = 25` — sekcja na końcu pliku.**

Źródło historycznego punktu odniesienia: pomiar 2026-11-25 przy `RUN_V = 22` (po scaleniu Ataku z Obrażeniami, Dziobnięcie ×2, kontry tylko od palnika 4; `DESIGN.md` sekcja 32). Bot `dev/sim-balance.mjs`, tryb pełny, 400 partii na komórkę (błąd ok. ±2 pp), te same ziarna co pomiar „przed”. Dla porównania: przed zmianą średnia 12 postaci wynosiła 24,7% (palnik 3), 19,2% (palnik 4), 5,7% (palnik 5); po zmianie 32,6% / 22,0% / 6,1%. Palniki 0–3 nie mają już kontr, więc są łatwiejsze.

## Wygrane bota, polityka bazowa (tryb pełny)

| Postać | Palnik 3 | śr. rund | Palnik 4 | śr. rund | Palnik 5 | śr. rund |
|---|---|---|---|---|---|---|
| rzeznik | 49,8% | 13,5 | 34,8% | 11,7 | 9,0% | 7,6 |
| barista | 34,3% | 11,4 | 26,0% | 10,6 | 8,0% | 7,2 |
| gigachad | 30,0% | 9,5 | 25,0% | 8,8 | 11,0% | 6,4 |
| ges | 35,8% | 10,8 | 24,3% | 9,5 | 8,8% | 7,0 |
| emeryt | 34,8% | 10,4 | 24,8% | 9,3 | 4,3% | 5,2 |
| pyrtek | 30,8% | 10,3 | 22,8% | 9,6 | 4,8% | 6,6 |
| zwiazkowiec | 35,5% | 10,8 | 22,5% | 9,0 | 6,8% | 5,9 |
| zjarany | 37,3% | 11,1 | 20,0% | 8,1 | 2,8% | 4,3 |
| sanepid | 39,5% | 12,3 | 17,8% | 8,6 | 5,3% | 6,0 |
| wanda | 25,5% | 9,3 | 16,5% | 8,2 | 3,5% | 5,6 |
| pacyfista | 21,3% | 10,2 | 16,5% | 9,0 | 3,0% | 6,0 |
| jajeczko | 16,0% | 7,2 | 12,8% | 6,5 | 5,8% | 5,5 |

Wcześniejsze punkty odniesienia (inne wersje reguł): `DESIGN.md` sekcje 9, 17 (palniki 0–5, Pyrtek 1000 runów), 27 (audyt).

## Wnioski z pomiaru (wartość decyzji, średnio po 12 postaciach, G4)

- Dokupowanie kafelków: najsilniejsza dźwignia (bez niego −12,4 pp).
- Dodatkowe rundy (Gruszka/Pipsztal): branie jest +EV; próg ok. 60% życia najlepszy.
- Drzwi ryzykowne: brać przy wysokim życiu (nigdy: −6,1 pp).
- Odpoczynek: próg 65–80% życia lepszy niż 55% (+0,5…+0,8 pp).
- Trasy strefowe bez wpływu (±0,5 pp); Ulepszanie i reroll to małe decyzje.
- Specjalizacja się nie opłaca (czyste buildy −2…−16 pp): synergie słabo nagradzają zaangażowanie.
- 6 z 8 Klątw Prezesa ma ujemne EV; pierwszy boss to ściana (25–35% partii na palnikach 4–5 kończy się na piętrze 6); palnik 5 daje botowi 1–7% wygranych.
- Rekomendacje do decyzji właściciela: sekcje 7–8 raportu (czekają na decyzję).

## Jak odświeżyć

- Jedna konfiguracja: `node -r ./dev/lib-prio.cjs dev/sim-balance.mjs --mode full --garnek 4 --char <id> --n 200 --table`.
- Cała siatka (postacie × palniki × warianty decyzji): `dev/analiza-ev.mjs` (wznawialny, niski priorytet, własny limit czasu, max 6 procesów); wynik jako `.jsonl`.
- Po odświeżeniu zaktualizuj tabelę, datę i `RUN_V` w tym pliku (jedno miejsce, bez kopii w innych dokumentach).

## Pomiar do pojedynku (2026-11-24, `RUN_V = 20`)

Tryb Szybki, palnik 5, bot `smart`, 300 partii na postać (±3 pp). Wygrane: gigachad 14,0%, jajeczko 13,7%, rzeznik 13,0%, ges 11,0%, barista 10,3%, zwiazkowiec 8,3%, pyrtek 7,0%, emeryt 6,0%, wanda 4,7%, sanepid 2,7%, pacyfista 2,7%, zjarany 1,7%. Średnio ukończonych pięter: najgorzej zjarany 3,05, emeryt 3,78, wanda 3,91. Trzy najsłabsze wg wygranych (zjarany, sanepid, pacyfista) trafiły do `DUEL.weak` w `duel.js`; po zmianie balansu odśwież listę.

## Patch 1.1 (RUN_V 23): pomiar 2026-11-25

Po usunięciu drzwi, Sile (płaski Atak) i krytyku z przepełnieniem. Bot `smart`, tryb pełny, 400 partii na komórkę (błąd ok. ±2 pp), te same ziarna. Średnia 12 postaci: palnik 3 / 4 / 5 = 34,2% / 20,0% / 6,4% (przed patchem 32,6% / 22,0% / 6,1%; bez Siły 29,0% / 16,0% / 4,5%). Tabela (p3, p4, p5 = wygrane; r = średnio ukończonych rund):

| postać | p3 | r | p4 | r | p5 | r |
|---|---|---|---|---|---|---|
| pyrtek | 36.8% | 11.2 | 23.0% | 9.6 | 5.0% | 6.8 |
| zjarany | 31.3% | 10.6 | 10.8% | 6.7 | 0.8% | 3.9 |
| barista | 45.3% | 12.9 | 31.3% | 11.5 | 10.0% | 8.1 |
| ges | 40.5% | 11.8 | 25.0% | 10.1 | 9.3% | 7.2 |
| rzeznik | 50.2% | 13.6 | 27.5% | 11.2 | 9.3% | 8.3 |
| gigachad | 32.3% | 9.8 | 22.3% | 8.8 | 12.0% | 7.0 |
| jajeczko | 13.8% | 7.1 | 8.8% | 6.4 | 5.5% | 5.6 |
| emeryt | 31.8% | 10.0 | 21.3% | 8.8 | 4.5% | 5.1 |
| sanepid | 39.5% | 12.4 | 16.5% | 8.4 | 5.3% | 6.1 |
| wanda | 24.8% | 8.7 | 18.3% | 7.8 | 5.5% | 5.8 |
| zwiazkowiec | 33.5% | 9.9 | 18.3% | 8.5 | 6.8% | 6.1 |
| pacyfista | 30.8% | 11.7 | 17.0% | 9.8 | 3.3% | 6.7 |
| **średnia** | 34.2% | 10.8 | 20.0% | 9.0 | 6.4% | 6.4 |

## Patch 1.2 (RUN_V 24): pomiar 2026-11-26

Po zmianach z `DESIGN.md` sekcja 36 (krzywa palnika, 10 punktów sensowności postaci, trasy, Klątwy). Bot `smart`, tryb pełny, 400 partii na komórkę (błąd ok. ±2 pp), te same ziarna co w Patchu 1.1. Tabela p3/p4/p5 = wygrane; średnie rund nie zostały zebrane w tym przebiegu (dla zjaranego po poprawce: 12,91 / 11,83 / 6,65).

| postać | p3 | p4 | p5 |
|---|---|---|---|
| pyrtek | 35.8% | 26.8% | 8.8% |
| barista | 45.5% | 34.0% | 13.3% |
| rzeznik | 49.5% | 30.5% | 10.8% |
| ges | 42.0% | 32.5% | 13.5% |
| gigachad | 32.5% | 25.0% | 12.8% |
| jajeczko | 15.5% | 11.3% | 7.2% |
| zjarany | 44.0% | 31.8% | 6.0% |
| pacyfista | 36.3% | 25.5% | 6.0% |
| emeryt | 43.8% | 33.5% | 8.5% |
| sanepid | 40.3% | 27.0% | 8.8% |
| wanda | 25.8% | 19.5% | 6.0% |
| zwiazkowiec | 32.0% | 21.0% | 8.5% |
| **średnia** | **36.9%** | **26.5%** | **9.2%** |

Delta do Patchu 1.1: p3 +2,5 pp, p4 +6,5 pp, p5 +2,8 pp. Rozrzut na p5 wąski (6,0–13,5% vs 0,8–12,0% wcześniej); cel p5 ~10–12% osiągnięty w granicach błędu pomiaru. Zjarany przestał dostawać Straż Pożarną za wrodzoną Chmurę Dymu — po tej poprawce p4 28,2→31,8%, p5 5,0→6,0%; bez poprawki było 28,2/5,0.

**Decyzja właściciela (2026-11-26):** p4 zostaje na poziomie 26,5% bez dalszych korekt, kontry Gruszki/Pipsztala pozostają wyłączone. P4 wyszedł łatwiejszy niż zakładano (~26,5% zamiast ~20%) głównie przez zniesienie tych kontr (diagnostyka: przywrócenie ich na p4 obniżyło wygrane o 1,5–4,7 pp u pytka/baristy/rzeźnika); reszta to wzmocnienia tras. Pełnej siatki EV (`dev/analiza-ev.mjs`) nie uruchomiono. Zmiany są lokalne, bez pusha.

## Patch 1.3 (RUN_V 25): pomiar 2026-12-06

Po dodaniu żywiołów (`DESIGN.md` sekcja 37): 100 nowych kart, 20 umiejętności, 7 statusów, 11 reakcji, progi żywiołów, ważenie ofert ×1,5, zwykłe piętro 5 Ziaren zamiast 4. Bot `smart`, tryb pełny, 400 partii na komórkę (błąd ok. ±2 pp).

| postać | p3 | p4 | p5 |
|---|---|---|---|
| pyrtek | 30.5% | 26.3% | 12.3% |
| barista | 42.0% | 35.5% | 16.3% |
| rzeznik | 38.5% | 32.8% | 13.0% |
| ges | 34.5% | 31.8% | 15.3% |
| gigachad | 19.3% | 16.8% | 6.5% |
| jajeczko | 14.0% | 11.0% | 8.5% |
| zjarany | 46.5% | 38.5% | 13.8% |
| pacyfista | 35.5% | 26.0% | 10.5% |
| emeryt | 29.5% | 29.3% | 9.5% |
| sanepid | 32.5% | 24.5% | 10.0% |
| wanda | 21.8% | 17.5% | 7.5% |
| zwiazkowiec | 30.8% | 24.5% | 9.5% |
| **średnia** | **31.3%** | **26.2%** | **11.1%** |

Delta do Patcha 1.2: p3 -5.6 pp, p4 -0.3 pp, p5 +1.9 pp. P4 zgodnie z decyzją właściciela (~26,5%), p5 w celu 10–12%. P3 trudniejszy, bo pula wzrosła ze 160 do 260 kart (rozmycie ofert: bot, który nie bierze nowych kart, spada na p4 do ok. 8–9%); na p4 i p5 rozmycie równoważy to, że kontry bossów słabiej trafiają w buildy mieszające żywioły. Bez nowych kart w puli silnik daje wyniki Patcha 1.2 (Pyrtek p3/p4 35,3 / 25,0%).

Style (Pyrtek, p3, `--arch`, przed ostatnimi wzmocnieniami Prądu i Pary): Ogień 29%, Mróz 31%, Salmonella 31%, Krew 30%, Wiatr 30%, Błoto 32%, Para 26%, Prąd 22,5% (najsłabszy; ograniczeniem nie są obrażenia Porażenia, tylko słabsze wsparcie kart).
