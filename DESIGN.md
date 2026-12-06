# Bulgot: dokument projektowy v1

**Awans albo rosół.** Status (2026-11-21): zbudowane i działające lokalnie, jeszcze niewypchnięte na produkcję. Wersja do czytania na luzie: https://claude.ai/artifact/82mJq2YbL4SgTLxrtQ21iR. Liczby poniżej to wartości po strojeniu symulatorem (patrz „Wyniki balansu”). Roboczy tytuł z fazy projektu: „Droga do Chickena”.

Bulgot to przeglądarkowy roguelike dla jednej osoby: kurczak ucieka przez 20 pięter fabryki rosołu i po drodze rośnie z pisklaka w Rambo Chickena. Gra nr 1 na pl3y.pl, priorytet to przeglądarka na komputerze.

## Decyzje (15 pytań, 2026-11-21)

| Obszar | Decyzja |
|---|---|
| Styl | Kreskówkowy wektor (SVG/Canvas) |
| Ton | Epicka parodia |
| Walka | Auto-walka plus 1–3 aktywne umiejętności z cooldownem |
| Widok | Scena z boku |
| Kafelki | 4 do wyboru, reroll za monety (Ziarna) |
| Typy kafelków | Statystyki, umiejętności, przedmioty z synergią, ryzyko i wydarzenia |
| Postacie | Start jako Pyrtek, kolejne odblokowywane |
| Meta-progres | Tylko odblokowania (kafelki, postacie), bez stałych bonusów mocy |
| Długość | Tryb szybki (10 rund) i pełny (20 rund) |
| Tryby v1 | Solo z rankingiem (dzienny seed, co-op i pojedynki odłożone) |
| Bossowie | Unikalne mechaniki i fazy |
| Zapis | Na serwerze, wznawianie z innego komputera |
| Konta | Tylko zalogowani (nick + PIN) |
| Dźwięk | Efekty plus muzyka włączana w menu |
| Trudność | Poziomy odblokowywane po wygranej (Temperatura Garnka) |
| Nazwa | Bulgot (odgłos wrzącej wody), hasło „Awans albo rosół” |

## 1. Wizja i lore

**Opowieść.** Kurnik Pod Dębem żył spokojnie, aż do nocy, gdy Korporacja Rosołowa S.A. zabrała cały drób na Wielki Rosół. Pisklę Pyrtek wypadło z ciężarówki i zostało samo. Teraz musi wrócić do fabryki, przebić się przez 20 pięter i obalić Prezesa Rosołu, żeby uwolnić Kurnik.

**Ton.** Epicka parodia. Narrator, zwany Kronikarzem, opowiada o kurczakach jak o bohaterach eposu: powaga w formie, absurd w treści. Przykładowe linijki:

- „I oto Pyrtek wzniósł dziób ku niebu, a niebo odpowiedziało mu sufitem chłodni.”
- „Mówią, że Brojler Zdzisław nigdy nie spał. To nieprawda. Po prostu nikt nie widział go na urlopie.”
- „Padł Prezes, a z nim upadł cały cennik.”

| Strefa | Rundy (pełny) | Miejsce | Boss |
|---|---|---|---|
| I | 1–6 | Kurnik i Podwórze | Brojler Zdzisław, Szef Zmiany (runda 6) |
| II | 7–12 | Magazyn Pasz i Chłodnia | Skubarka 3000 (runda 12) |
| III | 13–20 | Sortownia Jaj i Biuro Zarządu | Prezes Rosołu (runda 20) |

Forma kurczaka zmienia się z postępem: Pyrtek (rundy 1–6), Kogut (7–12), Kogut Bojowy (13–16), Rambo Chicken (17–20). Tryb szybki ma 10 rund, dwóch bossów (Brojler Zdzisław w rundzie 5, Prezes Rosołu w rundzie 10) i strefy I oraz II we wrogach; Prezes zawsze urzęduje w strefie III.

## 2. Pętla rozgrywki

Jedna runda to wybór kafelka, walka i nagroda; po 20 takich rundach (w trybie szybkim po 10) run kończy się zwycięstwem albo porażką.

1. **Start runu:** tryb (szybki albo pełny), postać i poziom trudności.
2. **Oferta:** 4 kafelki, jeden bierzesz za darmo, a pozostałe możesz dokupić za Ziarna (zwykły 6, rzadki 12, epicki 20, legendarny 30; wydarzeń nie kupisz). Pierwsza oferta zawsze zawiera umiejętność. Reroll kosztuje 2 Ziarna, każdy kolejny w tej samej rundzie o 1 więcej (2, 3, 4…); w nowej rundzie cena wraca do 2.
3. **Walka:** 30–60 sekund, automatyczna z aktywnymi umiejętnościami klikanymi przez gracza.
4. **Nagroda:** 4 Ziarna za rundę, 6 za bossa; po walce leczenie 35% maks. Życia. Przed walką można za 4 Ziarna odpocząć (+20% życia, raz na rundę).
5. **Boss:** po bossie 1 i 2 dodatkowa oferta 3 kafelków rzadkich lub lepszych.
6. **Koniec:** porażka kończy run (Gniazdo Zapasowe może ją raz odwrócić), wynik trafia do rankingu.

Oferta nigdy nie ma 4 kafelków tego samego typu. Rzadkość losuje się wg wag zależnych od rundy; statystyka Szczęście przesuwa wagi w stronę lepszych kafelków.

| Rzadkość | Rundy 1–6 | Rundy 7–12 | Rundy 13–20 |
|---|---|---|---|
| Zwykły | 70% | 50% | 35% |
| Rzadki | 25% | 35% | 38% |
| Epicki | 5% | 13% | 22% |
| Legendarny | 0% | 2% | 5% |

| | Szybki | Pełny |
|---|---|---|
| Rundy | 10 | 20 |
| Bossowie | runda 5 i 10 | runda 6, 12 i 20 |
| Czas runu | ok. 10 min | ok. 20 min |
| Ranking | osobny | osobny |

Wynik = (1000 × ukończone rundy + 50 × pozostałe Ziarna + premia za szybkość walk, maks. 2000) × (1 + 0,25 × poziom Garnka). Ranking trzyma najlepszy wynik gracza osobno dla każdego trybu.

## 3. Walka

Walka jest automatyczna: kurczak i wróg biją się sami, a gracz decyduje, kiedy użyć do trzech umiejętności aktywnych (klawisze 1, 2, 3 albo kliknięcie). Widok z boku: kurczak po lewej, wróg po prawej, nad głowami paski życia i wyskakujące liczby obrażeń.

| Statystyka | Start (Pyrtek) | Działanie |
|---|---|---|
| Życie | 70 | Gdy spadnie do 0, przegrywasz walkę |
| Atak | 8 | Bazowe obrażenia jednego ciosu |
| Szybkość ataku | 1,0 / s | Liczba ciosów na sekundę |
| Pancerz | 0 | Zmniejsza obrażenia (wzór niżej) |
| Szansa na trafienie krytyczne | 5% (siła ×1,5) | Szansa i siła mocniejszego ciosu |
| Unik | 0% | Szansa, że cios nie trafi |
| Regeneracja | 0 / s | Leczenie w trakcie walki |
| Szczęście | 0 | Poprawia rzadkość kafelków w ofertach |

```
obrażenia = Atak × (1 + b) × k × 100 / (100 + P)
```

b = suma premii procentowych, k = mnożnik krytyka (1, gdy cios nie jest krytyczny), P = pancerz celu. Wrogowie rosną z rundą r (tryb pełny; szybki ma 1.13 i 1.092, a bossowie w nim 80% życia i 90% ataku; na pierwszych 4 piętrach, w szybkim na 3, wrogowie mają +35% życia i -20% ataku):

```
Życie_r = Życie_0 × 1.107^(r-1)      Atak_r = Atak_0 × 1.07^(r-1)
```

Zasady silnika:

- Czas liczony w tickach po 100 ms, losowość z ziarna (seed): ta sama walka z tymi samymi wejściami daje zawsze ten sam wynik.
- Po 45 s wróg wpada w Furię (+5% obrażeń na sekundę), żeby walka nie utknęła w remisie. Limit 90 s.
- Umiejętności startują z 15% cooldownu (nie zabijają w 1. ticku, gotowe po ok. 1 s). Umiejętność wzięta drugi raz awansuje na poziom 2: +30% mocy i -20% cooldownu. Gdy wszystkie 3 sloty są zajęte, nowa umiejętność zastępuje wybraną.
- Ogłuszenie przerywa szarże i telegrafowane ataki bossów.

Przykład rundy 1: Pyrtek (70 Życia, Atak 8, 1 cios/s) kontra Szczur Pasz (19 Życia, Atak 3, 1,2 ciosu/s). Pyrtek wygrywa po ok. 3 s i traci kilka punktów Życia. Runda 1 uczy pętli; pierwsze większe wyzwanie dopiero w rundach 4–6.

## 4. Kafelki na start (31)

20 dostępnych od razu, 10 odblokowywanych osiągnięciami (sekcja 6). Wszystko w plikach danych JSON, dodanie kafelka nie wymaga zmian w kodzie.

### Statystyki

| Kafelek | Efekt | Rzadkość |
|---|---|---|
| Ziarno Mocy | +6 Atak | Zwykły |
| Ostry Dziób | +12% obrażeń | Zwykły |
| Twardy Grzebień | +20 maks. Życia | Zwykły |
| Szybki Dziób | +10% szybkości ataku | Zwykły |
| Pancerz z Pierza | +6 Pancerza | Zwykły |
| Czujne Oko | +8% szansy na trafienie krytyczne | Rzadki |
| Zwinne Nogi | +6% uniku | Rzadki |
| Ciepłe Gniazdko | +2 Regeneracji / s | Rzadki |
| Czterolistna Koniczyna | +10 Szczęścia | Epicki |

### Umiejętności aktywne

| Kafelek | Efekt | Cooldown | Rzadkość |
|---|---|---|---|
| Kukurydziany Grad | 5 pocisków po 60% Ataku | 6,5 s | Zwykły |
| Pianie Grozy | Ogłusza wroga na 2 s | 9 s | Rzadki |
| Jajeczny Granat | 250% Ataku w jednym uderzeniu | 8 s | Rzadki |
| Dziobnięcie Szału | +50% szybkości ataku przez 6 s | 12 s | Rzadki |
| Unik Skrzydłem | Nietykalność przez 1,5 s | 10 s | Epicki |
| Zagrzebanie w Sianie | Leczy 30% maks. Życia | 16 s | Epicki |

### Przedmioty z synergią

| Kafelek | Efekt | Zestaw | Rzadkość |
|---|---|---|---|
| Złote Jajo | +3 Ziarna po każdej wygranej rundzie | Jajeczne | Rzadki |
| Tykające Jajo | Co 8 s wybucha za 120% Ataku | Jajeczne | Rzadki |
| Gniazdo Zapasowe | Raz na run: wskrzeszenie z 40% Życia | Jajeczne | Epicki |
| Worek Kukurydzy | +8% Ataku za każde 10 Ziaren (maks. +40%) | Zbożowe | Zwykły |
| Młocarnia | 15% szans na rozbicie 10% Pancerza wroga przy trafieniu | Zbożowe | Rzadki |
| Siewnik | +1 Ataku na stałe po każdej wygranej rundzie | Zbożowe | Epicki |
| Opaska Rambo | +15% obrażeń, +10% szansy na trafienie krytyczne | Rambo | Rzadki |
| Kamizelka Kuloodporna | +15 Pancerza, -10% szybkości ataku | Rambo | Zwykły |
| Ostrogi Bojowe | Ataki krwawią: 4 obrażenia / s przez 3 s | Rambo | Rzadki |
| Okulary Aviatory | +30% do siły trafienia krytycznego | Rambo | Epicki |

Bonusy zestawów liczymy od dwóch posiadanych przedmiotów tego samego zestawu:

| Zestaw | 2 przedmioty | 3 lub więcej |
|---|---|---|
| Jajeczne | Tykające Jajo wybucha co 6 s | Wybuchy leczą 3% maks. Życia |
| Zbożowe | +10% Ziaren z nagród | Worek Kukurydzy bez limitu premii |
| Rambo | +20% Ataku | Ostatni Okrzyk: raz na walkę 3 s nietykalności poniżej 20% Życia |

### Ryzyko i wydarzenia

| Kafelek | Efekt | Rzadkość |
|---|---|---|
| Pakt z Lisem | +50% Ataku, -30% maks. Życia do końca runu | Rzadki |
| Szklane Skrzydło | +80% Ataku, -50% maks. Życia | Epicki |
| Tajemnicza Skrzynka | Losowy kafelek epicki, ale 25% szans na pułapkę (-15% Życia) | Rzadki |
| Sklepik Babci Kwoki | Wydarzenie: kupujesz 1 z 3 kafelków za Ziarna | Zwykły |
| Hazard w Kurniku | Stawiasz dowolnie wiele Ziaren: 50% podwajasz, 50% tracisz | Zwykły |
| Zakazana Pasza | +25% wszystkich statystyk, ale następny boss ma +30% Życia | Legendarny |

## 5. Bossowie i wrogowie

Każdy z trzech bossów ma własną mechanikę i fazy, a gracz ma na nie odpowiedź w postaci umiejętności aktywnych (ogłuszenie, unik, leczenie). Dzięki temu aktywne umiejętności ważą wtedy, gdy walka naprawdę jest trudna.

| Boss | Runda | Faza 1 | Faza 2 | Faza 3 |
|---|---|---|---|---|
| Brojler Zdzisław, Szef Zmiany | 6 (szybki: 5) | Co 15 s wzywa 2 Pisklaki-stażystów | Poniżej 50% Życia: Premia Motywacyjna, +30% szybkości ataku | brak |
| Skubarka 3000 | 12 | Tarcza z pierza (25% maks. Życia), którą trzeba zbić najpierw | Poniżej 40% Życia: co 10 s fala obrażeń z telegrafem 2 s, do uniku | Co 20 s Skubanie wyłącza losowy kafelek gracza na 10 s |
| Prezes Rosołu | 20 (szybki: 10) | Zebranie Zarządu: nietykalny, dopóki żyją dwaj Ochroniarze (Koty) | Poniżej 66%: Restrukturyzacja, blokuje jeden slot umiejętności na 8 s | Poniżej 33%: Wrzący Garnek, obrażenia rosną o 2% na sekundę, wyścig na DPS |

Zwykli wrogowie wchodzą pojedynczo lub w grupach po 1–3:

| Strefa | Wróg | Zachowanie |
|---|---|---|
| I | Szczur Pasz | Szybki i słaby, na rozgrzewkę |
| I | Lis Windykator | Przy trafieniu kradnie 1 Ziarno |
| I | Pies Łańcuchowy | Wolny, bardzo dużo życia |
| II | Mysz Magazynier | Wchodzi w roju po 3 |
| II | Wózek Widłowy | Szarżuje (można ogłuszyć albo uniknąć) |
| II | Bałwan z Chłodni | Każdym trafieniem spowalnia szybkość ataku gracza o 20% |
| III | Jajo-Sortownik | Robot z tarczą pochłaniającą pierwsze 3 ciosy |
| III | Kot Ochroniarz | Wysoki unik i krytyk |
| III | Księgowy Kanarek | Każdy cios zabiera 1 Ziarno |

Poziomy trudności dodają wrogów elitarnych (jeden na strefę, +50% nagród), ale zasady ich zachowań są te same, więc nowe treści dokłada się danymi.

## 6. Postacie, meta-progres i trudność

Między runami odblokowujesz wyłącznie nowe opcje (postacie i kafelki), nigdy stałą przewagę w sile, więc ranking pozostaje uczciwy. Postęp zapisuje się na koncie w Księdze Kurnika.

| Postać | Styl | Bonus startowy | Odblokowanie |
|---|---|---|---|
| Pyrtek | Uniwersalny | Statystyki bazowe | Od startu |
| Kwoka Babcia | Czołg | +30% Życia, -20% szybkości ataku, start z umiejętnością Zagrzebanie w Sianie | Ukończ pełny run |
| Kaczor Hazardzista | Ryzyko | +10 Ziaren, 1 darmowy reroll na rundę, więcej kafelków ryzyka w ofertach | Weź 5 kafelków ryzyka w jednym runie |
| Indor Bogdan | Ciężkie ciosy | +60% Ataku, -30% szybkości ataku, 15% szansy na trafienie krytyczne | Pokonaj Prezesa Rosołu w trybie szybkim |

Dziesięć kafelków jest zablokowanych na start:

| Kafelek | Jak odblokować |
|---|---|
| Czterolistna Koniczyna | Zbierz 100 Ziaren w jednym runie |
| Unik Skrzydłem | Pokonaj Brojlera Zdzisława |
| Zagrzebanie w Sianie | Wygraj walkę, kończąc ją z mniej niż 10% życia |
| Gniazdo Zapasowe | Dojdź do rundy 10 w trybie pełnym |
| Siewnik | Ukończ tryb szybki |
| Okulary Aviatory | Zadaj jednym trafieniem 150 obrażeń |
| Szklane Skrzydło | Weź Pakt z Lisem w 3 różnych runach |
| Tajemnicza Skrzynka | Ukończ 5 runów |
| Zakazana Pasza | Pokonaj Skubarkę 3000 |
| Hazard w Kurniku | Przegraj run z ponad 30 Ziarnami w kieszeni |

Trudność nazywa się Temperatura Garnka. Wygrana na poziomie N odblokowuje poziom N+1, a każdy poziom dodaje się do poprzednich i podnosi mnożnik wyniku o 25%.

| Poziom | Nazwa | Dodatkowy modyfikator |
|---|---|---|
| 0 | Letni | Brak |
| 1 | Ciepły | Wrogowie mają +10% Życia |
| 2 | Gorący | Reroll droższy o 1 Ziarno, pojawiają się elitarni wrogowie |
| 3 | Wrzący | Leczenie po rundzie spada z 35% do 20% |
| 4 | Kipiący | Bossowie mają +20% szybkości ataku |
| 5 | Wulkan Rosołu | Wrogowie mają +15% Ataku, a regeneracja w walce jest wyłączona |

Kosmetyka (czapeczki, kolory piór) jest poza wersją 1; miejsce w profilu gracza zostawiamy na później.

## 7. Architektura techniczna

Cała logika gry żyje na serwerze, a przeglądarka ją rysuje i podpowiada: serwer losuje oferty, trzyma stan runu i sprawdza każdą walkę tym samym kodem, który gra w przeglądarce.

```
Przeglądarka (/bulgot/)            pl3y-server                    Durable Objects
  Ekrany i walka  ──HTTPS──▶  Routing i auth (/api/bg/*, pt) ──▶  BgPlayer (1 na gracza)
  sim.js (kopia)  ◀─ sync ──  sim.js i dane (źródło prawdy)  ──▶  BgRanks (singleton)
  Dane JSON (kopia) ◀ sync ─  Symulator balansu (dev)
```

- **Serwer:** nowy folder `pl3y-server/src/games/bulgot/`, dwie nowe klasy Durable Objects i nowa migracja `v8` w `wrangler.toml` (istniejących klas i tagów nie ruszamy). `BgPlayer` (jeden na gracza, klucz z nicku: profil, odblokowania, aktywny run) i `BgRanks` (singleton: ranking). Tożsamość z tokena gracza `pt`, jak w rankingu Miliona.
- **Frontend:** repo `bulgot` na GitHub Pages pod `/bulgot/`; wpis w lobby (`GAMES` w `egozaur.github.io`, bez `JOIN`, bo gra jest solo) już dodany, czeka na push.
- **Bez WebSocketów i lobby:** gra solo to zwykłe żądania HTTP, więc nie ma reconnectów ani pokojów.
- **Weryfikacja walki (replay):** serwer wydaje seed walki, klient symuluje lokalnie dla płynności i po walce wysyła listę wejść (tick i slot umiejętności). Serwer powtarza walkę z tym samym seedem i dopiero wtedy zapisuje wynik, więc podrobiony wynik nie przejdzie. Powtórka walki to ok. 600–900 ticków, czyli mało pracy dla Workera.
- **Deterministyczność:** silnik używa wyłącznie dodawania, odejmowania, mnożenia i dzielenia oraz własnego generatora z seeda; bez `Math.random`, `Date` i funkcji trygonometrycznych.
- **Dane:** kafelki, wrogowie, bossowie, postacie i poziomy Garnka w jednym module JS po stronie serwera (`data.js`), kopiowanym do frontendu skryptem sync (jak `mafia/dev/sync-engine.mjs`). Dodanie treści nie wymaga zmian w kodzie silnika.
- **Zapis:** stan runu zapisuje się po każdym wyborze i po każdej walce. Przerwana walka startuje od nowa z tym samym seedem, więc nie da się „losować do skutku”.
- **Testy i balans:** testy w `test/games/bulgot/` (28 testów) oraz symulator `bulgot/dev/sim-balance.mjs`, który puszcza np. 1000 runów prostymi strategiami i pokazuje odsetek wygranych na rundę i na build.

| Trasa | Po co |
|---|---|
| `POST /api/bg/run/start` | Nowy run: tryb, postać, poziom Garnka |
| `GET /api/bg/run` | Wznowienie aktywnego runu |
| `POST /api/bg/run/pick` | Wybór kafelka z oferty (indeks 0–3) |
| `POST /api/bg/run/reroll` | Przelosowanie oferty za Ziarna |
| `POST /api/bg/run/fight/start` | Seed walki dla bieżącej rundy |
| `POST /api/bg/run/fight/finish` | Lista wejść, weryfikacja i wynik walki |
| `GET /api/bg/profile` | Odblokowania i osiągnięcia gracza |
| `GET /api/bg/ranks` | Ranking, osobno dla trybu szybkiego i pełnego |

## 8. Plan etapów i ryzyka

Wszystkie siedem etapów jest wykonanych (2026-11-21), a gra działa w przeglądarce w trybie lokalnym (`?local=1`) i na kodzie serwera. Do zrobienia zostaje wypchnięcie na produkcję i granie na prawdziwym serwerze.

1. ✔ **Silnik walki i symulator (M).** Czysty JS w `pl3y-server/src/games/bulgot/`, testy, bez UI. Gotowe, gdy ta sama walka z tym samym seedem daje identyczny wynik, a symulator pokazuje odsetek wygranych na rundę.
2. ✔ **Scena walki (M).** Frontend `bulgot`: Pyrtek kontra Szczur Pasz, animacje, paski życia, liczby obrażeń, klawisze 1–3. Gotowe, gdy walkę przyjemnie się ogląda i da się w niej klikać umiejętności.
3. ✔ **Pętla runu lokalnie (L).** Ekran 4 kafelków, reroll, Ziarna, 10 rund i 15 kafelków, w trybie `?local=1` jak inne gry. Gotowe, gdy tryb szybki da się przejść od początku do końca.
4. ✔ **Serwer i zapis (M).** `BgPlayer`, trasy `/api/bg/*`, weryfikacja przez replay, wznawianie runu, logowanie. Gotowe, gdy zamknięcie karty w środku runu i powrót z innego komputera działa.
5. ✔ **Pełna treść (L).** 30 kafelków, 3 strefy, 3 bossowie z fazami, 4 formy kurczaka, teksty Kronikarza i tryb pełny z 20 rundami. Największa porcja pracy.
6. ✔ **Meta i ranking (M).** `BgRanks`, odblokowania, trzy dodatkowe postacie, poziomy Garnka 0–5.
7. ✔ **Dźwięk, balans i wydanie (M).** Efekty i muzyka, strojenie symulatorem, wpis w lobby, test w przeglądarce Edge.

| Ryzyko | Skutek | Jak ograniczamy |
|---|---|---|
| Balans (20 rund, 30 kafelków, synergie) | Zepsute buildy albo nuda | Symulator od etapu 1, liczby trzymane w JSON |
| Ilość treści | Najdroższy element projektu | Start od 15 kafelków i jednego bossa, reszta dokładana danymi |
| Rozjazd silnika w przeglądarce i na serwerze | Serwer odrzuca uczciwe wyniki | Jeden plik `sim.js` kopiowany skryptem, testy porównujące oba |
| Animacje sceny | Styl wygląda tanio | Wektorowe postacie z 2–3 klatkami i tweenami, styl ustalony przed bossami |
| Fałszowanie rankingu | Bezwartościowa tabela | Replay wejść na serwerze i istniejące limity na IP |

Rozstrzygnięte przed startem: nazwa i adres to **Bulgot** pod `/bulgot/`, ikony kafelków to własne SVG, a umiejętności mają 3 sloty.

## 9. Wyniki balansu (po dodaniu dokupowania) (symulator, 1000 runów botem)

Bot wybiera kafelki heurystyką (siła buildu = obrażenia × wytrzymałość), używa umiejętności we właściwych momentach i potrafi przelosować słabą ofertę. Człowiek powinien radzić sobie podobnie albo lepiej. Cel: wczesne rundy bezpieczne, skoki trudności na bossach i w strefie III.

| Konfiguracja | Wygrane bota |
| --- | --- |
| Pełny, Garnek 0, wszystkie kafelki, bot dokupuje | ok. 65% |
| Pełny, Garnek 0, bot nie dokupuje wcale | ok. 13% |
| Pełny, Garnek 0, tylko 21 startowych kafelków | ok. 46% |
| Szybki, Garnek 0 | ok. 65% |
| Pełny, bot wybierający losowo | poniżej 1% |

Postacie (pełny, Garnek 0): Pyrtek ok. 40%, Kwoka Babcia ok. 49%, Kaczor Hazardzista ok. 33%, Indor Bogdan ok. 37%. Powtórzenie: `node dev/sim-balance.mjs --mode full --n 1000 --table`.

## 10. Rozbudowa (2026-11-21, noc): efekty, Mutacje, nowe przedmioty, Wylęgarnia, Odznaki

Pełne listy (nazwy, liczby, opisy) są w `pl3y-server/src/games/bulgot/data.js`. Tu jest tylko projekt.

### Efekty statusowe (`STATUS`)
| Efekt | Działanie | Limit |
|---|---|---|
| Oparzenie | co sekundę stosy × 10% Ataku (min. 1 na stos), ignoruje pancerz i tarcze | 10 stosów (+Kostka Rosołowa) |
| Mróz | każdy stos -8% szybkości ataku wroga; 5 stosów = zamrożenie na 1,5 s (boss: połowa), przerywa szarżę | 5 (Zamrażarka: 4) |
| Salmonella | co sekundę stosy × 6% Ataku; po śmierci nosiciela 50% stosów przechodzi na następnego wroga | 12 |
| Krwawienie | co sekundę stosy × (moc krwawienia + 8% Ataku) | 3 (+Kolczatka, Pierzasta Burza) |

Nakładanie: szansa przy zwykłym ataku (`burnHit`, `frostHit`, `poisonHit`) albo umiejętności. Wrogowie mogą mieć odporność (`resist`). Nietykalny wróg (Prezes z Ochroniarzami) nie dostaje efektów.
Żywioły (`ELEMENTS`: Ogień, Lód, Salmonella, Krew, Jajo, Ziarno, Korpo) to oznaczenia na kartach.

### Umiejętności: 14 i Mutacje
Nowe: Rosołowy Chlust (Oparzenie na wszystkich), Lodowy Dziób, Zgniłe Jajo, Kogucia Kontra (połowa obrażeń i oddawanie), Darcie Pierza, Piaskowa Kąpiel (wrogowie pudłują), Dziobanie Premii (Ziarna za zabójstwo), Egzekucja Ostrogą.
Trzecia kopia umiejętności = **Mutacja**: wybór 1 z 2 gałęzi (`SKILLS.*.muts`, w runie `{ id, lvl: 3, mut: 1|2 }`). Moc i cooldown jak na poziomie 2 plus efekt gałęzi. Protokół: `pick/buy/shop/bonus` przyjmują `mut`; bez niego serwer odpowiada kodem `mut` i klient pokazuje okno wyboru.

### Przedmioty: 25 (zestawy 6)
Nowe zestawy z progami 2/3/4: **Rosołowe** (Chochla, Kostka Rosołowa, Lubczyk, Garnek Ciśnieniowy), **Chłodnicze** (Kostka Lodu, Termometr, Zamrażarka, Szron na Piórach), **Korporacyjne** (Teczka, Krawat, Polisa Ubezpieczeniowa = kontra na Lisa, Premia Kwartalna). Stare zestawy dostały po jednym przedmiocie: Zepsute Jajo (Jajeczne), Mokra Pasza (Zbożowe), Kolczatka (Rambo).

### Wylęgarnia (`RECIPES`) i progi (`MILESTONES`)
8 przepisów: para przedmiotów automatycznie wykluwa legendarny przedmiot (składniki znikają, nowy ma efekty obu i premię, liczy się do obu zestawów). Wyklutych nie ma w ofertach, składniki już wyklutego też nie wracają. Odkryte przepisy są w profilu (`recipes`) i w Księdze (zakładka Wylęgarnia, nieodkryte jako „?”). Znacznik „Wylęgarnia!” na karcie mówi, że kafelek dokończy przepis.
Progi: co 3 kopie tej samej statystyki dają nazwaną premię (np. 3× Ziarno Mocy = Kolba Mocy +15% Ataku).

### Odznaki, elity, nowi wrogowie, wydarzenia
- **Odznaki Pracownicze** (`BADGES`, 12): po wygranej z bossem albo elitą faza `badge`: wybór 1 z 3 (`choose {i}`), potem ewentualny bonus po bossie. Także w Kapliczce. Pasywne, w `run.badges`.
- **Elity** są od Garnka 0 (pełny: piętra 4, 10, 16; szybki: 4, 8), +30% życia, +12% ataku, najwyżej z jednym pomocnikiem, z cechą (`AFFIXES`, 7). Od Garnka 2 dwie cechy, ale na wczesnych piętrach zawsze jedna. Cechy widać w podglądzie piętra.
- **Nowi wrogowie**: Kaczka Podpalaczka (strefa I, podpala bohatera), Kurczak z Zamrażarki (strefa II, odporny na Mróz, wstaje raz, chyba że płonie), Sęp Audytor (strefa III, co 6 s zdejmuje efekty z sojuszników i dostaje tarczę).
- **Wydarzenia**: Automat z Paszą (5 Ziaren = 2 losowe statystyki), Kontrakt z Działem HR (etat: +30% Ataku i -2 Ziarna na rundę / B2B: +15 Ziaren i -15% Życia; ukryte kafelki `umowa-etat`, `umowa-b2b`), Kapliczka Świętego Rosołu (pełne leczenie albo Odznaka).

### Balans po rozbudowie (bot, 1000 runów)
Wzrost wrogów: pełny 1,125 (życie) i 1,08 (atak), szybki 1,14 i 1,098. Strefa III w pełnym ma dodatkowo +30% życia i +12% ataku zwykłych wrogów (`MODES.full.zoneMul`). Prezes: 108 życia, 12 ataku. Garnek 5: +5% ataku wrogów i regeneracja o połowę słabsza (zamiast wyłączonej).
| | Pełny | Szybki |
|---|---|---|
| Garnek 0 | 59,5% | 59,5% |
| Garnek 1 / 2 / 3 / 4 | 53 / 50 / 42 / 37% | – / 48 / – / 34% |
| Garnek 5 | 14% | 21% |
| Tylko kafelki startowe (nowy gracz) | 49% | 55% |
| Bez dokupowania | 17% | – |
Porażki rozkładają się na elity i bossów (po 2–6%), strefa III straszy do końca, Prezes w szybkim zabija ok. 13% runów.

## 11. Rozbudowa „jeszcze jedna partia” (2026-11-21): 10 mechanik retencji

Cel: więcej powodów do kolejnego runu (combo, ryzyko, nieprzewidywalność, rewanż). Wszystko liczy serwer (deterministycznie z ziarna runu), klient tylko rysuje.

### W walce i na kafelkach
- **Reakcje** (`REACTIONS`, `sim.js` → `react()`): dwa różne efekty na jednym wrogu. Oparzenie + Mróz = **Szok Termiczny** (15% Ataku na stos obu efektów, maks. 300%, zdejmuje Mróz i połowę Oparzenia); Salmonella + Krwawienie = **Gorączka** (5 s: Salmonella i Krwawienie +50%, śmierć w Gorączce daje 3 stosy Salmonelli pozostałym); Mróz + Krwawienie = **Kruchość** (następne trafienie zawsze krytyczne, także umiejętnością). Przerwa 3 s na wroga i reakcję. Odkryte reakcje trafiają do profilu (`p.reactions`) i Księgi.
- **Kafelki rosnące** (`TILES[].grow`, licznik `run.grow`, logika w `stats.js` i `fightFinish`): Pierze Weterana (+3% Ataku za wygraną poniżej 40% Życia, maks. 15), Trofeum z Piór (+2 maks. Życia za wroga, do 4 na walkę, maks. 60), Skarbonka Pisklęcia (+1 Ziarno, +1 za piętro bez Odpoczynku, maks. +5).
- **Okno Gdakania** (`RULES.chainWindow/chainPct/chainStun`): umiejętność do 1,5 s po poprzedniej: 2. w serii +20% obrażeń, 3. +50%; trzy różne = Pełna Kurza Seria (Popłoch: ogłuszenie 1 s).

### Ryzyko i nagroda
- **Rozwidlenie Korytarza** (`MODES.*.doors`, faza `door`, `choose {i}`): pełny 2, 5, 8, 11, 14, 17; szybki 2, 6, 9. Drzwi „Tylko dla personelu”: pierwszy wróg ma cechę elity (losowana z ziarna), 165% Życia i 125% Ataku, najwyżej z jednym pomocnikiem; nagroda +8 Ziaren albo wybór 1 z 3 rzadkich kafelków (faza `bonus`). Bez Odznaki.
- **Lombard Lisa** (`pawn {id}`, `redeem`): zastaw kafelka (nie umiejętność, nie umowa, nie z wadą) za pełną cenę rzadkości; wykup tylko na następnym piętrze za 150%; przepadek: `run.foxDebt++`, Lisy Windykatory +25% Życia/Ataku i +1 do limitu kradzieży za każdy.
- **Odsetki w Spiżarni** (`RULES.interestPer/interestMax`, `CHARS.kaczor.interestMax`): po wygranej +1 Ziarno za każde 10 niewydanych, maks. 3 (Kaczor 5). Niezależne od Odsetek zestawu Korporacyjnego.

### Nieprzewidywalność
- **Okólniki Zarządu** (`DECREES`, `run.decrees` = 3 różne z ziarna przy starcie): Oszczędności Energii (Mróz 2x dłużej, Oparzenie o połowę), Audyt Wydatków (2 darmowe rerolle na piętro, dokupowanie +50%), Wyjazd Integracyjny (zestawy +1 sztuka), Premia Motywacyjna (wrogowie +15% Życia, +3 Ziarna za piętro), Praca Zdalna (Odpoczynek x2, leczenie po walce -10 pkt proc.), Tryb Pilny (Furia od 30 s, premia za szybkość x2). Widok zdradza tylko okólnik bieżącej strefy.
- **Wadliwa Partia** (`FLAWS`, `run.flawAt`, `run.flawed`): w głównej ofercie 25% szans, że jeden kafelek statystyki/przedmiotu ma wadę. Dodatnie efekty +50%; wada (Samozapłon, Rozklejony, Wybuchowa Usterka, Ciężki, Kruchy, Żarłoczny) jest ukryta i zaczyna działać po następnej walce. Wylęgarnia usuwa wadę razem ze składnikiem; Lis nie przyjmuje wadliwego towaru.

### Meta między runami
- **Awans Wroga (Nemezis)** (`profile.nemesis`, `run.nemesis`, `makeNemesis`): zwykły wróg, który zakończył run (nie boss), dostaje tytuł, imię, cechę elity i kradnie losowy kafelek (nie umiejętność). W następnym runie czeka na zwykłym piętrze swojej strefy (140% Życia, 115% Ataku, +10/+5 pkt proc. za każdy kolejny awans), z jednym pomocnikiem. Pokonany: kafelek wraca, Odznaka Sprawiedliwość Kurnika (`BADGES.sprawiedliwosc`, `special`, poza losowymi ofertami), Nemezis znika z profilu. Jeśli znowu wygra: `lvl++`.

### Balans po rozbudowie (bot, 600–800 runów)
Same nowe mechaniki podniosły wygrane bota z 58% do ok. 80% (G0), głównie przez ryzykowne drzwi. Po wzmocnieniu wroga za drzwiami (165/125%) i przestrojeniu wzrostu (pełny `grow` 1,14/1,093, szybki 1,16/1,11): G0 pełny 60%, szybki 57%, G2 52%, G5 17–19% (tak jak przed rozbudową). Pomiar pojedynczych mechanik: nakładka z nadpisanymi `RULES`/`MODES` (wszystko wyłączone = 59%, zgodnie z poprzednią wersją).

## 12. Szablony pięter, ukryty podgląd i remaster (2026-11-22)

### Szablony pięter (serwer: `data.js` → `FLOOR_TPL`, `rules.js` → `floorTemplate`, `encounterIds`, `buildSetup`)
Losowane z osobnej soli ziarna runu (`hash('tpl')`), więc nie zmieniają losowania zwykłych wrogów. Nie dotyczą wczesnych pięter (`MODES.*.early.rounds`), bossów, elit, Nemezis ani ryzykownych drzwi. Wagi: Zwykłe 40, Czempion 15, Rój 15, Zwiad 15, Para 15.
- **Czempion**: 1 wróg (bez rojów), +80% Życia, nazwa „Czempion …”.
- **Rój**: 3 wrogów (bez rojów), każdy 60% Życia i 70% Ataku.
- **Zwiad**: 1 wróg z następnej strefy, skalowany do bieżącego piętra (nie ma go w strefie III).
- **Para**: 2 różne gatunki; silniejszy +8 Pancerza, obaj regenerują 1% Życia na sekundę (istniejące pole `regenPct`, bez zmian w silniku walki).
Szablon trafia do `setup.tpl` (baner na starcie walki) i do dziennika rund (`log[].tpl`).

### Ukryty podgląd (`rules.js` → `hideFoes`, `view()`)
Garnek 0: widok ma `enemies` i `tpl`. Od Garnka 1: `enemies = null`, `tpl = null`, `affixes = null`, `hidden = true`; wyjątek: piętro z bossem (`enemies = [boss]`). Ukrycie jest po stronie serwera; skład poznajesz dopiero z `fightstart`. Test serwera przeszukuje cały widok pod kątem identyfikatorów i nazw wrogów.

### Wersja reguł runu (`RULES` → `RUN_V = 2`)
Run z inną wersją (`run.v`) `BgPlayer` unieważnia przy pierwszym żądaniu (`voided: true` w odpowiedzi, klient pokazuje komunikat). Decyzja właściciela: bez dokańczania starych runów. Przy każdej zmianie, która zmienia spotkania lub powtórkę walki, podbij `RUN_V`.

### Balans po zmianach (bot, 700 runów)
Same szablony prawie nie ruszyły wyniku (pełny 61%, szybki 56%). Właściciel chciał trudniejszego startu („ciężej wygrać za pierwszym razem”), więc wzrost wrogów podniesiono: pełny `grow` 1,155/1,10 (było 1,14/1,093), szybki 1,18/1,12 (było 1,16/1,11). Wynik: G0 pełny 48%, szybki 45%; G2 38%/33%; G5 8%/9% (było 17–19%).

### Interfejs (frontend)
- Tempo walki: stałe ×1 (wybór ×2/×3, przycisk w walce i klawisz F usunięte 2026-11-23). Okno Gdakania liczy się w tickach.
- Zamrożenie klatki po Reakcji i wejście bossa wstrzymują tylko obraz (`F.stopUntil`): zegar walki nie liczy, więc powtórka na serwerze się zgadza.
- Paski porównania (Atak / Obrona: słabo / OK / mocno) liczą typowego wroga strefy z jawnych danych (`zoneCompare` w `app.js`), bez składu piętra.
- Wszystkie nowe animacje to CSS/SVG; `prefers-reduced-motion` wyłącza liczniki, paralaksę, pióra i światła alarmowe.


## 13. Poziomy kafelków, Ulepszanie i łup z bossów (2026-11-22, etap 1 z 3)

Cel aktualizacji: kafelki mają poziomy (rodziny po 3 poziomy + legendarny z bossów + Ulepszanie), a pula rośnie z 60 do ok. 120. **Etap 1** dotyczy statystyk (+18 kafelków: 9 rodzin × (2 nowe zwykłe + legendarny) = 27 nowych, stare 9 zostają); etapy 2 (przedmioty i umiejętności) i 3 (ryzyko i legendarne przedmioty) są jeszcze przed nami.

### Rodziny statystyk (`STAT_FAMILIES` w `data.js`, generują `STAT_TILES` i `STAT_FAMS`)
| Rodzina | Poz. 1 (Zwykły) | Poz. 2 (Rzadki) | Poz. 3 (Epicki, stare id) | Poz. 4 (Legendarny, łup z bossa) |
|---|---|---|---|---|
| Życie | Grzebień z Taśmy +2 | Grzebień Hodowlany +7 | Grzebień Barberski +20 (`twardy-grzebien`) | Grzebień Rosołowego Króla +35 |
| Atak | Ziarenko z Podłogi +1 | Ziarno Selekcjonowane +2 | Ziarno Mocy +6 | Ziarno Pierwszego Jajka +10 |
| Obrażenia | Nadpiłowany Dziób +1% | Dziób Szlifowany +4% | Ostry Dziób +12% | Dziób Prezesa +20% |
| Szybkość ataku | Dziób po Kawie +1% | Dziób po Espresso +3% | Szybki Dziób +10% | Dziób Maszynowy +18% |
| Pancerz | Puch Zbity w Kulę +1 | Pierze Prasowane +2 | Pancerz z Pierza +6 | Zbroja Wyroczni Kurnika +10 |
| Krytyk | Zezowate Oko +1% | Oko Kontrolera Jakości +3% | Czujne Oko +8% | Oko Cyklopa z Chłodni +14% |
| Unik | Śliskie Nóżki +1% | Nogi Akrobaty +2% | Zwinne Nogi +6% | Cień Skrzydła +10% |
| Regeneracja | Słoma z Wczoraj +0,2 / s | Gniazdko z Siana +0,7 / s | Ciepłe Gniazdko +2 / s | Wieczny Ogień Kuchenki +3,5 / s |
| Szczęście | Trójlistna Koniczyna +1 | Koniczyna z Kapliczki +3 | Czterolistna Koniczyna +10 | Pięciolistna Koniczyna Zarządu +16 |

- Każdy kafelek ma `fam` (rodzina) i `lvl` (1–4), rzadkość = poziom − 1 (Zwykły, Rzadki, Epicki, Legendarny), `repeat: true`. Poziomy 1 i 2 mają `next` (id następnego poziomu). Poziom 4 ma `boss: true`.
- Poziom 3 zachowuje **stare id**, więc profile, Księga i testy się nie psują. Czterolistna Koniczyna dalej wymaga odblokowania `u-koniczyna` (nowe kafelki startują odblokowane).
- Legendarne (`boss`): nigdy w ofertach, rerollach, bonusie, Sklepiku, Automacie ani w puli startowej (`tileAvailable` zwraca `false`, `STARTER_TILES` je pomija). Moc 150–180% poziomu 3.
- Progi statystyk (`MILESTONES`, 3 kopie = premia) dotyczą kafelków **poziomu 3** (stare id); Ulepszanie jest drogą do progu.
- **Regeneracja jest liczona w dziesiątych częściach Życia na sekundę** (`stats.regen`: 10 = 1 / s). Silnik (`sim.js`) kumuluje ułamki (`regAcc`), więc 0,5 / s daje 1 Życia co 2 s. Wszystkie stare wartości regeneracji w danych (Ciepłe Gniazdko, Zjarany, Karta Multisport, próg Kurza Drzemka) przeliczono ×10; klient pokazuje `T.fmtRegen`.
- Automat z Paszą wypluwa statystyki tylko poziomu 3; Tajemnicza Skrzynka losuje epickie spoza statystyk (inaczej 9 nowych epików statystyk rozwodniłoby ją).

### Ulepszanie (akcja `upgrade {id}`)
- 3 kopie tego samego kafelka poziomu 1 lub 2 zlewają się w 1 kafelek następnego poziomu rodziny, za darmo. Tylko w fazie `offer` (obok Lombardu), więc powtórka walki jest bez zmian. Poziom 3 → legendarny to **nie** ulepszanie.
- Błędy: `phase` (zła faza), `index` (nie masz kafelka), `level` (brak `next`), `copies` (mniej niż 3). Wada fabryczna zlanej kopii znika razem z nią (`flawed` nie ma więcej wpisów niż kopii). Życie rośnie o przyrost maks. Życia jak przy zwykłym zdobyciu kafelka.
- `view().up` = id kafelków, które da się teraz zlać (tylko w ofercie; nie zdradza niczego o przyszłości). Dziennik rundy ma `upgrades: [{from,to}]`, `stats.upgrades` liczy zlania.
- Klient: przycisk „Zlej kafelki” (klawisz U), okno z wierszami „3× X → Y” (`showUpgrade`), dźwięk `unlock`, toast, krótka animacja chipa (`.chip.fresh`).
- **Proporcje**: od 2026-11-23 zlanie daje premię ponad sumę kopii, patrz `DESIGN.md` sekcja 19 (wcześniejsze „zlewanie nie traci mocy” zostało zastąpione).

### Łup z bossów (faza `loot`)
- Po pokonaniu bossa (poza ostatnim, który kończy run): Odznaka (jak dotąd) → **łup z szansą `RULES.lootChance` = 15%** (`lootRoll`, losowanie z ziarna runu; bez trafienia od razu bonus albo następne piętro): wybór 1 z 3 legendarnych statystyk (`RULES.lootSize`), losowanych z ziarna runu (`mix(seed, round, hash('loot'))`), najpierw takie, których jeszcze nie masz → oferta bonusowa (po bossach z `bonusAfter`) → następne piętro. Okazji jest 1 w trybie szybkim (boss 5) i 2 w pełnym (bossy 6 i 12), więc łup trafia się w ok. 15–28% runów.
- Wybór przez zwykłe `choose {i}` (faza `loot`, `pending.kind = 'loot'`, odpowiedź `looted`), dziennik: `log[].loot`, `stats.loot`. `view()` w fazie łupu ma pustą `offer`, a `pending.offer` to 3 id (nic o przyszłych ofertach).
- `RUN_V = 3` (stare runy unieważniane: zmienia się przebieg po bossie i regeneracja).

### Grafika
Jedna ikona na rodzinę (`ICON_OF` w `art.js`: poziomy 1, 2 i legendarny dzielą ikonę poziomu 3). Plakietka poziomu `.lvl` (`lvlTag` w `app.js`): I szary, II papier pakowy, III złoty, ★ legendarna z poświatą; na kartach (róg), w chipach panelu, w oknie zlewania. Wyglądu karty `.tile` nie zmieniono. Księga Kurnika: legendarne są zablokowane do pierwszego zdobycia („Łup z bossa”), podpowiedź (`tip.js`) pokazuje poziom i co się zleje.

### Balans (bot, quick/full, 1000–1500 runów)
Kafelki statystyk poziomu 1 i 2 osłabiły wczesną grę (przed zmianą: szybki 45%, pełny 48%; po samej zmianie danych: szybki 31%, pełny 14%). Skompensowano wagami rzadkości i tempem wzrostu wrogów:
- `RARITY_WEIGHTS`: `[[45,35,20,0],[30,36,30,2],[18,34,43,5]]` (było `[[70,25,5,0],[50,35,13,2],[35,38,22,5]]`). Waga legendarnych (rarity 3) została niska, bo w ofertach jest tylko Zakazana Pasza.
- Po zmniejszeniu poziomów 1–2 i łupu z szansą 15% ponowny retuning: `MODES.quick.grow` `{hp 1.135, atk 1.092}` (pierwotnie 1.18 / 1.12), `MODES.full.grow` `{hp 1.115, atk 1.072}` (pierwotnie 1.155 / 1.10). Wyniki bota: szybki Pyrtek ok. 46%, Zjarany ok. 55%, Indor ok. 59% (zostawiony), pełny Pyrtek ok. 46%.
- Łup z bossa to potężny zastrzyk: bez niego w trybie szybkim bot wygrywa o ok. 15 punktów proc. mniej. Wyniki: patrz podsumowanie etapu w `CLAUDE.md`.


## 14. Etap 2: nowe przedmioty i umiejętności (2026-11-22)

Pula: 121 kafelków (24 umiejętności, 50 przedmiotów, 27+9 statystyk, ryzyko bez zmian). `RUN_V = 4`.

### +14 przedmiotów (zestawy mają teraz 6–7 sztuk, próg 4 jest osiągalny)
| Zestaw | Nowe | Efekt |
|---|---|---|
| Rosołowe (7) | Wywar Dnia | gdy płonący wróg ginie, połowa jego stosów Oparzenia przechodzi na następnego (`burnSpread`) |
| | Tłusta Pokrywka | +1 Pancerza za każdy stos Oparzenia na wrogach, maks. +12 (`burnArmor`) |
| | Szczypta Soli | +20% obrażeń zadawanych wrogom z Oparzeniem (`vsBurn`) |
| Chłodnicze (6) | Lodowa Spódnica | wrogowie z Mrozem lub zamrożeni zadają o 30% mniej obrażeń (`frostWeak`) |
| | Szron Poranny | pierwszy cios walki nakłada 5 stosów Mrozu (`firstFrost`) |
| Jajeczne (6) | Jajko Niespodzianka | co 9 s wybuch 130% Ataku i losowy skutek: 3 stosy Oparzenia, Mrozu, Salmonelli, Krwawienia albo leczenie 8% (`surprise`) |
| | Kura Nioska | +1 Ziarno po wygranej za każdy przedmiot Jajeczny, maks. +4 (w `stats.js`) |
| Zbożowe (7) | Kombajn Zbożowy | 20% szans, że zwykły atak uderza też pozostałych za 40% (`cleave`) |
| | Spichlerz | +12 maks. Życia, +20% Ziaren z nagród (jedyny „liczbowy”) |
| | Strach na Wróble | wrogowie zaczynają ogłuszeni na 1,5 s, bossowie na 0,8 s (`scare`) |
| Rambo (7) | Karabin Maszynowy | 15% szans na podwójne uderzenie (`double`) |
| | Apteczka Polowa | raz na walkę, poniżej 50% Życia, leczy 25% (`medkit`) |
| Korporacyjne (6) | Służbowy Samochód | Odpoczynek za darmo (`restDisc 4`), leczenie po wygranej +10 pkt proc. |
| | Open Space | każda użyta umiejętność ma 12% szans na natychmiastowy reset cooldownu (`skillReset`, limit 60%) |

### +10 umiejętności (każda ma 2 Mutacje)
Ogień: **Wrzątek z Kotła** (podwaja Oparzenie na celu i +3; Wrzątek Hurtowy, Gotowanie na Wolnym Ogniu), **Podpałka** (6 s: każdy atak nakłada Oparzenie; Pochodnia, Długi Knot). Lód: **Mroźny Powiew** (3 stosy Mrozu na wszystkich; Zamieć, Szron na Piórach), **Sopel w Plecy** (110%, ×3 w wroga z Mrozem; Odłamki, Lodowa Seria). Trucizna: **Zakwas Babci Kwoki** (podwaja Salmonellę; Burzliwa Fermentacja, Zakwas Mamy). Krew: **Wyrywanie Pazurów** (100%, 3 Krwawienia, leczenie za stosy; Krwawy Taniec, Wampirze Pazury). Jajo: **Jajeczny Wir** (3 jaja po 70%; Jajecznica, Dziesiątka). Ziarno: **Garść Ziarna** (5 s +30% obrażeń i leczenie 10%; Wiadro Ziarna, Biesiada). Korpo: **Zwolnienie Dyscyplinarne** (130%, wróg poniżej 25% Życia, nie boss, odchodzi, +1 Ziarno; Odprawa, Restrukturyzacja). Styl obronny: **Kurze Pogotowie** (4 s leczenia 8% / s; Pełne Pogotowie, Dyżur Nocny).

Wszystkie efekty są w `sim.js` (nowe pola `igniteUntil`, `dmgUntil`, `hotUntil`, `ffDone`, `medUsed`, `nextSurprise`), statystyki w `stats.js`. Ikony: 24 nowe wpisy w `ICON` (`art.js`), kontrola wzrokowa i pełność: `dev/e2e-ikony.mjs`. Bot (`sim-balance.mjs`) zna nowe umiejętności i przybliża wartość nowych efektów w `power()`.

### Balans (bot)
Rozcieńczenie puli obniżyło wyniki (szybki 39%, pełny 38%), więc `grow` znów w dół: szybki `{1.125, 1.086}`, pełny `{1.109, 1.068}`. Wyniki: szybki Pyrtek 47%, Zjarany 53%, Indor 57%, Kwoka 65%, Kaczor 53%; pełny Pyrtek 46%. Statystyki kafelków (1500 runów pełnych): żaden nowy kafelek nie odstaje rażąco (przedmioty 58–80% wygranych wśród runów, które je miały, umiejętności 42–54%); najczęściej wybierany jest Karabin Maszynowy (70%).


## 15. Etap 3: ryzyko i legendarne przedmioty (2026-11-22)

Pula: 134 kafelki (6 nowych ryzyka, 6 legendarnych przedmiotów, wyklęty Dinozaur). `RUN_V = 5`.

### +6 kafelków ryzyka
| Kafelek | Zysk | Cena |
|---|---|---|
| Pożyczka Chwilówka | +15 Ziaren od razu (`coinsNow`) | -2 Ziarna po każdej wygranej rundzie; Lis jej nie przyjmuje (`noPawn`) |
| Dopalacz z Biedronki | +40% szybkości ataku | -25% maks. Życia |
| Nadgodziny Bez Dopłaty | +30% obrażeń | Odpoczynek leczy o połowę mniej (`restHalf`) |
| Dieta Cud z Kantyny (Zwykły) | +15 Pancerza | -30% szybkości ataku |
| Układ z Zarządem | +12 Ziaren od razu | następny boss +25% Życia (`bossBoost`, jak Zakazana Pasza) |
| Los na Loterii | +25 Szczęścia | -1 Ziarno po każdej wygranej rundzie |

### +6 legendarnych przedmiotów (rzadkość 3, flaga `legend`)
- **Droga zdobycia:** wypadają w zwykłych ofertach, rerollach, bonusach i Skrzynce, ale **dopiero od 60% runu** (`tileAvailable`: strefa III w trybie pełnym od piętra 13, w szybkim od piętra 7). Wagę rzadkości 3 (`RARITY_WEIGHTS`: 0 / 2 / 5) podbija Szczęście. Cena dokupienia 30 Ziaren.
- **Złoty Rosołek:** każde nałożenie efektu statusowego daje +1 stos (`allStatus`).
- **Kogut Alfa:** umiejętność w 1. slocie jest gotowa od początku walki i ma -50% cooldownu (`firstReady`, `alphaCd`).
- **Jajko Dinozaura:** kafelek rosnący (`grow` 5); po 5 wygranych piętrach zamienia się w **Dinozaura** (`hatched`, +60% Ataku i Życia); klient pokazuje okno „Wykluło się!” (`dino` w odpowiedzi `fightfinish`).
- **Plan B:** raz w każdej walce, po spadku do zera, wstajesz z 30% Życia i 3 s nietykalności (`planB`; działa też po Gnieździe Zapasowym).
- **Akcje Zarządu:** po wygranej +25% posiadanych Ziaren, maks. 12 (`bigInterest`).
- **Dziób Mistrza Ceremonii:** umiejętności mogą zadawać trafienia krytyczne (`skillCrit`, `inSkill` w `sim.js`), +15% krytyka.

### Balans
Szybki `grow` zmieniony na `{1.12, 1.083}` (pełny bez zmian `{1.109, 1.068}`). Bot: szybki Pyrtek 47%, Zjarany 54%, Indor 60%, Kwoka 66%, Kaczor 56%; pełny Pyrtek 47%. Legendarne mają bardzo wysoką skuteczność wśród runów, które je zdobyły (94–99%), ale to głównie efekt selekcji (dochodzą tylko runy po 60% drogi). Jeśli okażą się zbyt mocne w grze: podnieś próg 60% w `tileAvailable` albo obniż wagę rzadkości 3.


## 16. Dziewięć nowych postaci (2026-11-22)

Postaci jest 14 (`CHARS` w `data.js`), `RUN_V = 6`. Każda ma blokadę w `UNLOCKS` (kind `char`) i warunek w `profile.js` (`CHECKS`).

| Postać | Styl | Efekty | Odblokowanie |
|---|---|---|---|
| Kurczak Barista | Szybkie ciosy | +35% szybkości ataku, -30% Życia, -10% Ataku, start: Dziobnięcie Szału | Wygraj walkę w mniej niż sekundę |
| Gęś Księgowa | Ekonomia | +15 Ziaren, +1 Ziarno po rundzie, Odsetki do 6, -15% Ataku | Miej 200 Ziaren naraz |
| Kurczak Lodziarz | Mróz | 20% Mrozu przy ataku, wrogowie z Mrozem -10% obrażeń, -20% szybkości ataku, start: Lodowy Dziób | Zamroź 8 wrogów w jednym runie |
| Kura Pielęgniarka | Leczenie | +2 Regeneracji / s, leczenie po rundzie +10 pkt proc., -25% Ataku, start: Zagrzebanie | Wygraj walkę z mniej niż 10% życia |
| Kogut Rzeźnik | Krwawienie | każdy atak krwawi, limit +1, -15% Życia, -10% Ataku, start: Darcie Pierza | Pokonaj Skubarkę 3000 |
| Indyczka Wróżka | Szczęście | +20 Szczęścia, 1 darmowy reroll na rundę, -10% Życia | Zdobądź 3 Odznaki w jednym runie |
| Kurczak Stażysta | Powolny start | -25% Ataku i Życia, +6% wszystkich statystyk za każde wygrane piętro (maks. +60%; `perFloor`, `loadout.floors`) | Przegraj 5 runów |
| Kurczak Mutant | Umiejętności | -25% cooldownu, -20% Życia, losowa umiejętność na start (`randomSkill`, z ziarna runu) | Zmutuj 3 umiejętności w jednym runie |
| Dinozaur (sekretny) | Ukryty | start z Jajkiem Dinozaura (`startTiles`), -8% Ataku i Życia | Wyklu Dinozaura (`stats.dino`) |

Perliczka Strażniczka (unik z ripostą) została odłożona. Postacie rysuje wspólny szablon `HEN` w `art.js` (paleta + akcesoria); jajko Dinozaura jest sekretne jak Zjarany, ale hasło „dzioby” działa tylko dla Zjaranego (`hasCode`).

Balans bota (szybki / pełny): Barista 52 / 54%, Gęś 51 / 49%, Lodziarz 55 / 59%, Pielęgniarka 58 / 63%, Rzeźnik 59 / 54%, Wróżka 58 / 60%, Stażysta 47 / 48%, Mutant 55 / 56%, Dinozaur 52 / 56%. Pierwotnie Rzeźnik (bleed 3, +2 limitu) miał 86%, a Stażysta (+4%) 24%. Uwaga: „Cała Zagroda” (`a-zagroda`) i procent ukończenia gry liczą teraz 14 postaci. Test: `dev/e2e-postacie.mjs`.


## 17. Wielki balans: wartości kart, Ulepszanie za 2, trudne palniki (2026-11-22)

Powód: poziomy 1–2 statystyk były znikome (np. +1% obrażeń), a rodziny kart bardzo nierówne. Narzędzia: `dev/analiza-kart.mjs` (ile % siły buildu dodaje karta na różnych etapach runu), `sim-balance.mjs --grant id[+id]@runda` (kafelek za darmo w danej rundzie, czysty pomiar siły bez błędu przeżywalności), `--arch burn|frost|poison|bleed|stats|skills|items|econ|crit|tank` (bot faworyzuje styl), `--prefer id`, wspólna `dev/lib-power.mjs`.

### Statystyki: nowe wartości (poz. 1 / 2 / 3 / legendarny)
Cel: dwie kopie poziomu 3 dają podobny wzrost siły (ok. +10–17 pkt proc. wygranych na palniku 2) w każdej rodzinie; poziom 1 ≈ 30%, poziom 2 ≈ 60% poziomu 3.
| Rodzina | wartości |
|---|---|
| Życie | +4 / +8 / +14 / +24 |
| Atak | **+7% / +14% / +22% / +38% Ataku** (dawniej płaskie +1/+2/+6; Atak jest teraz procentowy, a `heroStats` zaokrągla go `Math.round`) |
| Obrażenia | 6 / 12 / 20 / 34% |
| Szybkość ataku | 7 / 13 / 22 / 38% |
| Pancerz | 3 / 6 / 10 / 17 |
| Krytyk | 8 / 15 / 26 / 44% |
| Unik | 3 / 6 / 10 / 17% |
| Regeneracja | 0,3 / 0,5 / 0,9 / 1,5 na sekundę |
| Szczęście | 6 / 12 / 20 / 34 |
Ulepszanie kosztuje teraz **2 kopie** (`RULES.upgradeCost`), więc zlanie 2 → 1 nie traci mocy na poziomie 1 → 2. Indor ma +55% Ataku (było 60%), bo zaokrąglenie Ataku dałoby mu +1.

### Kafelki wyrównane pomiarem (`--grant`, wygrane pkt proc. na palniku 2)
Plan B 15% Życia i 1,5 s (było 30% / 3 s, +20 pkt), Zakazana Pasza +12% wszystkiego (było +25%), Apteczka Polowa 10% (było 25%), Karabin Maszynowy 10% (było 15%), Dinozaur +30% po 4 piętrach (było +60% po 5; Jajko Dinozaura nie wykluwało się w trybie szybkim), Złoty Rosołek +50% obrażeń Oparzenia i Salmonelli, Dziób Mistrza +20% krytyka i +25% mocy krytyka, Akcje Zarządu +20% Ziaren z nagród, Open Space 25% (było 12%). Postacie: Kwoka +20% Życia i −25% szybkości ataku (było +30% / −20%), Pielęgniarka +1,2 / s i +8 pkt leczenia, Stażysta +5% za piętro (maks. +35%).

### Palniki (poziomy trudności)
Premie dla wrogów rosną z piętrem (`garnekRamp`: 40% wartości na 1. piętrze, 100% na ostatnim), dzięki czemu wyższe palniki nie zabijają w pierwszej walce, tylko dociskają coraz mocniej.
| Palnik | Efekt (skumulowany) |
|---|---|
| 1 Ciepły | wrogowie +10% Życia |
| 2 Gorący | +7% Ataku, reroll +1 Ziarno, elity 2 cechy |
| 3 Wrzący | leczenie po rundzie 35% → 25%, +3% Życia wrogów |
| 4 Kipiący | bossowie +20% szybkości ataku i +15% Życia |
| 5 Wulkan Rosołu | +8% Życia i +8% Ataku wrogów więcej, bossowie +10% Życia więcej, −1 Ziarno po wygranej, regeneracja o połowę słabsza |
`MODES.*.grow`: szybki 1.088 / 1.058, pełny 1.087 / 1.052. `RUN_V = 7`.

### Wyniki bota (Pyrtek, 1000 runów)
| Palnik | Tryb pełny | Tryb szybki |
|---|---|---|
| 0 | 42% | 44% |
| 1 | 36% | 37% |
| 2 | 30% | 30% |
| 3 | 20% | 21% |
| 4 | 13% | 15% |
| 5 | 2,8% | 3,0% |
Postacie w szybkim: palnik 0 od 44% (Pyrtek, Wróżka) do 60% (Indor, Lodziarz, Gęś, Pielęgniarka), palnik 5 od 2,6% (Zjarany) do 9% (Kwoka). Bot gra rozsądnie, ale człowiek bez ogrania zwykle wygrywa mniej; jeśli zbyt trudno, zacznij od obniżenia `grow`.

## 18. Siedem nowości: Klątwy, Dogrywka, trasy, warianty bossów, Arena Duchów, Towarzysz, Kurnik (2026-11-23)

Wszystko liczy serwer (`pl3y-server/src/games/bulgot/`), klient rysuje. `RUN_V = 8`. Testy: 248 (w tym 9 nowych), e2e: `dev/e2e-nowosci.mjs`.

### 1. Klątwy Prezesa (`CURSES`, `CURSE_MAX = 3`)
Dobrowolne utrudnienia wybierane w kroku 2 ekranu startowego (`start {curses: [id]}`). Każda dodaje `pct` do wyniku (sumują się): `liveScore = baza × (1 + 0,25 × palnik) × (1 + suma klątw)`. Zakaz Wymian (+25%, reroll niemożliwy), Przegrzany Piec (+30%, wrogowie +15% Życia i Ataku), Zakaz Drzemek (+5%, bez Odpoczynku), Podatek Kurzy (+18%, -2 Ziarna po walce), Ciasne Gniazdo (+20%, 2 sloty umiejętności), Pospiech (+6%, Furia od 30 s), Mgła Zarządu (+8%, ukryty skład piętra), Kruche Kości (+30%, -25% Życia). Procenty dobrane pomiarem bota (`sim-balance.mjs --curses a,b`): każda klątwa obniża wygrane o tyle, ile daje punktów, trzy ciężkie naraz to ok. 5% wygranych.

### 2. Dogrywka (`run.endless`, `run.cleared`, faza `victory`)
Po pokonaniu ostatniego bossa run nie kończy się od razu: faza `victory`, `choose 0` = Dogrywka, `choose 1` = koniec. Wygrana jest zaliczona w momencie pokonania Prezesa (`run.cleared = run.done`), więc porażka w Dogrywce (`endRun`) nadal daje `ended = 'win'` (`run.fell = true`). Piętra ponad limit trybu: wrogowie rosną dodatkowo o 7% Życia i 5% Ataku na każde piętro (procent składany, `RULES.endlessHp/Atk`) ponad zwykły wzrost, super-boss co 5 pięter (`SUPER_BOSSES`: Skubarka 9000, Rada Nadzorcza, Prezes Zero, po kolei). Osobny ranking głębokości: `GET /api/bg/ranks?mode=&kind=deep` (klucz `d:<tryb>` w `BgRanks`, sortowanie po `deep`, potem wyniku).

### 3. Trasy (`ROUTES`, faza `route`, `run.routes[strefa]`)
Na pierwszym piętrze strefy II i III (poza bossem) gracz wybiera 1 z 2 tras losowanych z 5. Trasa działa do końca strefy: wrogowie (poza bossami i Duchem) mają modyfikatory życia/ataku/spowolnienie/tarczę, a ekonomia: Ziarna za piętro, darmowy reroll, leczenie, zniżka cen, Szczęście w ofertach. Bot wybierający zawsze pierwszą opcję trzyma ok. 44% (bez tras 43%), czyli trasy są neutralne dla bota, a człowiek wybiera mądrzej.

### 4. Warianty bossów (`BOSS_POOL`, `BOSSES.*.mech`, `bossFor`)
Każde miejsce bossa (`brojler`, `skubarka`, `prezes`) ma 3 kandydatów losowanych z ziarna runu (oryginał z wagą 2): Szef Nocnej Zmiany (oślepia), Król Szczurów (rój stażystów), Wielka Chłodnia (zamieć), Wózek Prototyp (po szarży się przegrzewa), Dyrektor Finansowy (kradnie Ziarna, Audyt, blokuje umiejętności), Wampir z Działu HR (wampiryzm, szał). Mechaniki bossów to teraz lista `mech` (`summon`, `rage`, `plucker`, `guarded`, `block`, `tyrant`, `night`, `blizzard`, `crash`, `audit`), a nie sprawdzanie id. `out.boss` = slot (odblokowania i osiągnięcia działają), `out.bossVar` = wariant (liczony osobno w `profile.bosses`). Grafika: te same figury z odcieniem (`tint` → klasa `.tint-*` w CSS).

### 5. Arena Duchów (kafelek-wydarzenie `arena-duchow`, od 3. piętra, nie na bossie, elicie, Nemezis ani ryzykownych drzwiach)
Po każdym runie z co najmniej 3 piętrami w dzienniku `BgPlayer.saveGhost` zapisuje w `BgRanks` ducha (`g:<tryb>:<n>`, jeden na gracza i tryb): postać, `curve` (statystyki bohatera z każdego piętra: Życie, Atak, szybkość, Pancerz, krytyk, unik), kafelki, liczniki wygranych i porażek. Wybranie Areny pobiera cudzego ducha (`ghost-pick`, z tego samego trybu, bez własnego); gdy nikogo nie ma, walczysz z własnym Odbiciem. Duch ma statystyki z piętra odpowiadającego bieżącej rundzie (`ghostStats`: 95% Życia, 114% Ataku). `choose 0` = walka (`run.arena`), `choose 1` = odwrót. Wygrana: +6 Ziaren i bonus 3 rzadkich kafelków; przegrana kończy run jak każda walka. Wynik walki idzie do licznika ducha (`ghost-result`), `state` zwraca `myGhost` (Kurnik pokazuje „Twój Duch”). Widok nie zdradza krzywej ani klucza gracza.

### 6. Towarzysz (`COMPANIONS`, `run.companion`, kafelek-wydarzenie `schronisko`)
Schronisko dla Piskląt: adopcja 1 z 3 (4 z Pisklęcarnią 3). Sześciu: Pisklę (cios 18/28/40% Ataku), Trzmiel (leczy 2/3/4% Życia), Salamandra (Oparzenie), Bałwanek (Mróz), Gąsior (blok i ogłuszenie), Kot (Ziarna, Szczęście). Wartości po pomiarze: pierwsza wersja dawała botowi +9 pkt proc. już na poziomie 1, więc osłabiona. Poziom 1–3 rośnie po każdym pokonanym bossie (`compLevel`, `out.compUp`). W silniku `Fight.compAct` (co `every` ticków), stałe premie przez `stats.js`. Klient rysuje figurkę obok bohatera (`.unit.ally`).

### 7. Kurnik (`KURNIK`, akcja `kurnik {id}`, `profile.feathers`, `profile.kurnik`)
**Bramka (decyzja właściciela, 2026-11-25): Kurnik jest otwarty od 20. poziomu Stażu** (`KURNIK_MIN_STAZ`, ok. 6145 Nadgodzin, `kurnikOpen(p)` w `profile.js`). Wcześniej gracz widzi budynki i ceny (okno z banerem, przyciski wyłączone), Pióra z runów się zbierają, ale kupno zwraca `locked`, a `start` ignoruje `profile.kurnik`. Funkcja jest zablokowana, nie usunięta ani ukryta. Jednorazowa migracja `kurnikGate(p)` (flaga `flags.kurnikGate`, wywoływana przy wczytaniu profilu w `BgPlayer`): kto nie ma 20. poziomu, traci wszystkie dotychczasowe ulepszenia (bez zwrotu Piór, licznik `kurnikBuys` zerowany); kopia w `profile.kurnikLegacy` to tylko zapas, nic jej nie czyta. Po dojściu do 20. poziomu nic nie jest już resetowane. Osiągnięcia zdobyte wcześniej zostają. `RUN_V` bez zmian (reguły runu te same, zmienia się tylko wejście).
Pióra za run: piętra + 8 za wygraną + 2 za palnik + 2 za piętro Dogrywki. Siedem budynków po 3 poziomy (koszt 12/28/55 Piór, Siłownia 20/45/80, Pisklęcarnia 25/60/110): Spiżarnia (+1 Ziarno na start za poziom), Gabinet Lekarski (+5 pkt proc. Odpoczynku), Siłownia (+1% Życia i Ataku), Skarbiec Prezesa (+1 Ziarno za bossa), Kantyna (darmowy reroll na pierwszym piętrze strefy), Szkoła Kurzych Sztuczek (-4% cooldownu), Pisklęcarnia (poz. 1 start z losowym towarzyszem, poz. 2 wybór z 4 w Schronisku, poz. 3 towarzysz o poziom wyżej). Pomiar bota (pełny, palnik 0, baza 43%): pojedynczy budynek na 3. poziomie to +0 do +9 pkt proc., wszystkie siedem naraz ok. 67% (+24), czyli pełny Kurnik to sporo, ale daleko od gwarantowanej wygranej, a palniki 4–5 dalej bolą. Run zapamiętuje poziomy w chwili startu (`run.kurnik`), więc zakup w trakcie runu nic nie zmienia.

### Osiągnięcia
Przeklęty, Wróg Publiczny Nr 1, Dogrywka, Nieskończony Rosół, Pogromca Duchów, Najlepszy Przyjaciel, Zbieg Okoliczności, Gospodarz Kurnika, Kurnik Marzeń.

### Balans (bot, pełny, 1000 runów, palnik 0)
Przed zmianami 42,8%, po: 43,8% (trasy dostrojone tak, żeby były neutralne dla bota). Dogrywka (bot, 300 runów): ok. 40% runów pokonuje Prezesa, a z nich średnio +14 pięter ponad limit w trybie pełnym (najgłębiej +36) i +6 w szybkim (najgłębiej +24). `sim-balance.mjs --endless` drukuje te liczby. Klątwy: patrz punkt 1.

## 19. Ulepszanie z premią (2026-11-23)
Problem: przy kosztach 2 kopie zlanie L2→L3 zawsze traciło moc (np. 2 × Pierze Prasowane = 12 Pancerza → Pancerz z Pierza = 10), a bot zlewał ok. 0,03–0,18 razy na run (zysk tylko z progu poziomu 3).
Zmiana: wartości poziomów układają się tak, że **zlanie daje +8…25% ponad sumę dwóch kopii** (L1 → L2 → L3 → legendarny). Tabela (L1/L2/L3): Życie 3/7/16, Atak % 5/11/24, Obrażenia 5/11/25, Szybkość 5/11/24, Pancerz 2/5/11, Krytyk 5/12/28, Unik 2/5/11, Regeneracja (dziesiąte) 2/5/11 (legendarna 17), Szczęście 4/9/21. Poziomy 3 (stare id) lekko wzrosły, poziomy 1–2 spadły, więc same oferty L1/L2 są słabsze, a zlewanie realnie się opłaca.
Balans (bot, 600 runów): szybki ok. 47%, pełny ok. 37,5% (wcześniej 46,7% / 38%); `grow` pełny 1.091/1.056, szybki 1.090/1.060. Bot zlewa teraz ok. 0,5 razy na run w pełnym. `RUN_V = 11`.

### Aktualizacja (2026-11-23): Pisklęcarnia poz. 2 i suwak głośności
- **Pisklęcarnia poz. 2+**: towarzysza wybierasz z 3 losowych jeszcze przed pierwszą ofertą (faza `event`, `pending = { kind: 'adopt', opts, start: true }`; po wyborze lub `-1` wraca faza `offer`). Poz. 1 zostaje losowym towarzyszem, poz. 3 daje dodatkowo towarzysza o poziom wyżej. Schronisko dla Piskląt ma zawsze 3 opcje. `RUN_V = 12`.
- **Suwak głośności** w „Dźwięk i walka” (`bulgot:vol`, 0–100, domyślnie 100, `audio.setVolume`; głośność główna = 0,5 × suwak).

## 20. Staż, Sklepik Zakładowy, Dyżur dnia, Księga Rosołów, przycisk wymiany (2026-11-23)
- **Staż** (poziom konta w tle, `profile.xp/talons/lvlPending/buffs`; `STAZ`, `stazCost(n) = 20·n^1,15`, `STAZ_TITLES`, `LEVEL_REWARDS` w `data.js`). Nadgodziny za run = piętra + 8 za wygraną + 2 za poziom palnika + 2 za piętro Dogrywki, maks. 40 (`xpFor`). Każdy poziom daje 2 Talony i czeka wybór 1 z 2 nagród (Premia kwartalna = Pióra, Dodatkowy Talon, Praca po godzinach = +30% Nadgodzin, Prowiant = +3 Ziarna, Bon = +2 darmowe przetasowania; premie z `takeBuffs` działają w następnym zwykłym runie). Akcje: `levelchoice {i}`, w profilu `staz` i `lvlPending`.
- **Sklepik Zakładowy** (`SHOP`, `SLOTS`, akcje `shopbuy {id}`, `wear {id,on}`, `profile.wardrobe {owned, eq}`): 6 kosmetyków (Kask Górniczy, Okulary Pilota, Dres Osiedlowy, Fartuch Kucharza, Aura Rosołu, tytuł Dyrektor Kurnika). Stroje to nakładki SVG w `art.js` (`setOutfit`, `outfitWrap`; głowa w (66,40), tułów w (48,64) u wszystkich postaci), widać je w grze, na ekranie końca, w Księdze (bez, `plain`) i na duchach Areny (`ghost.wear`). Tytuł pojawia się w rankingu (`ttl`).
- **Dyżur dnia** (`start {daily:true}`, `dailyOf(data)` w `profile.js`, data wg Europe/Warsaw): jeden run dla wszystkich (tryb szybki, Pyrtek, palnik 0, startowa pula kafelków, ziarno z daty, 1 Klątwa bez Zakazu Wymian, bez Kurnika, premii, Nemezis, Arena z Odbiciem), jedno podejście na dzień. Ranking dnia w `BgRanks` (`dy:<data>`, `/daily-submit`, `/daily-list`, Worker `GET /api/bg/daily`). Talony: 1 za ukończenie, +2 za wygraną, +1 od 3 dni z rzędu, +2 od 7. Nie zmienia rekordów, palnika ani zwykłego rankingu.
- **Księga Rosołów** (`SOUPS` 30 przepisów, `soupOf`, `profile.soups`): wygrana gotuje rosół: specjalne (palnik 4+, 2 Klątwy, ledwo żywy, bez skazy, 10+ dokupień, 60+ Ziaren, towarzysz poz. 3, Dogrywka 5+), potem żywioł (4+ kafelki, najwięcej), potem postać, na końcu Domowy. Zakładka „Rosoły” w Księdze, wpis na ekranie końca.
- **Przycisk wymiany** nazywa się „Przetasuj Taśmę” z ceną obok (`T.REROLL`); Klątwa Zakaz Wymian daje `rerollCost = null` i zablokowany „Taśma zablokowana”. `RUN_V = 13`. Test: `dev/e2e-staz.mjs`, testy serwera (257).

## 21. Tryb kasynowy: automat przy przetasowaniu (2026-11-23)
- **Odblokowanie** (`CASINO_REROLLS = 5` w `data.js`): 5 przetasowań na jednym piętrze (`run.cur.rerolls`, zeruje się na kolejnym piętrze). Serwer ustawia `profile.casino = { unlocked: true, on: false, asked: false }` i zwraca `casinoAsk: true`. Domyślnie wszystko wyłączone i ukryte (w ustawieniach nie ma przełącznika, dopóki nie odblokowane).
- **Pytanie** na wielkim ekranie: „Widzę, że masz skłonność do kręcenia. Włączyć tryb kasynowy?”, dwa przyciski „Tak” i „tak” (oba włączają; akcja `casino {on:true}`, `asked: true`). Jeśli gracz odświeży stronę przed odpowiedzią, pytanie wraca (`maybeCasinoAsk`).
- **Po włączeniu** tryb działa stale; w „Dźwięk i walka” jest przełącznik „Tryb kasynowy” (`casino {on}`; odblokowanie zostaje). Szanuje też ustawienie „Animacje”.
- **Automat** (`casinoSpin` w `app.js`, CSS `.slotm`): po `reroll` oferta jest już wylosowana przez serwer, klient tylko zamienia karty w 4 okienka z walcami (ikony losowych kafelków z publicznej puli) i odsłania je od lewej do prawej (co 230 ms). Rzadki kafelek: walec zwalnia przed końcem; epicki: wibracja ekranu i plansza „EPICKI!”; legendarny: złota ramka i „JACKPOT!”. Dźwięki `reeltick`, `reelstop0..3` w `audio.js`. Klik, spacja lub dowolny klawisz przerywa (odsłania wszystko od razu); `render()` przerywa bez śladu. Ramka ma ujemny margines równy paddingowi, więc układ się nie zmienia (bez przewijania).
- Test: `dev/e2e-kasyno.mjs`; testy serwera (259).

## 22. Pełnoekranowa walka, animacje umiejętności i 20 nowych umiejętności (2026-11-23)

### Ekran walki (tylko obraz, bez zmian w silniku)
- Walka rysuje się w osobnej warstwie `#fightlayer` doklejonej do `<body>` (nie w `#screen`, więc bez `zoom`): scena na cały ekran, cienki górny pasek (piętro, strefa, timer, Pauza, Menu), na dole pigułka „SERIA” (Okno Gdakania) i trzy szerokie szklane kafelki umiejętności, pod nimi Kronikarz. `stopFight()` usuwa warstwę. Style: `fight.css` (ładowany po `style.css`, nadpisuje stare reguły areny).
- Jednostka `--u` = 1% wysokości okna (na telefonie w pionie szerokości); postacie, plakietki i efekty liczone w `--u`, więc skalują się razem. Układ wrogów: `ENEMY_LAYOUT` (1–5 wrogów), boss `BOSS_POS` i pomagierzy `MINION_POS`, bohater `HERO_POS`, towarzysz `COMP_POS` (`app.js`).
- Plakietka HP: sama nazwa i pasek z liczbą w środku (bohater zielony, wrogowie czerwoni, boss z podpisem i szerszym paskiem). Bez kartki, bez białego wypełnienia.
- Kafelek umiejętności: ikona w pierścieniu cooldownu (`--cd`, `stroke-dashoffset`), nazwa, stan („GOTOWE · ★”, „ODNAWIA · 3,6 s”), numer klawisza. Kolor akcentu z `SK_COLOR` (`fx.js`). Użycie: ściśnięcie kafelka i fala (klasa `.used`).
- Tła stref w `scenes.js` (`fightScene(zone)`): I Kurnik i Podwórze (wieczór, kurnik, płot, wieżowiec Rosołexu), II Magazyn Pasz i Chłodnia (hala, worki, mroźna komora), III Biuro Zarządu (dach wieżowca o zachodzie słońca, lądowisko).
- Wąskie ekrany (≤ 760 px): kafelki pionowe, bez Kronikarza i timera (media query w `fight.css`).

### Animacje umiejętności (`fx.js`)
- Każda z 44 umiejętności ma recepturę `RECIPES[id]` złożoną z prymitywów: `fly` (pocisk z smugą), `burst`, `rise`, `spray`, `floorRing`, `slash`, `bolt`, `flash`, `puff`, `stamp`, `banner` i aur na bohaterze (`aura()` + klasy `.u-*`). Receptura dostaje kontekst z `fxBase()`/`skillFx()` w `app.js` (punkty liczone z położenia sylwetek, trafienia i łuki wyczytane ze zdarzeń tego ticku) i zwraca `{ base, step, byX }` = po ilu ms pokazać liczbę, błysk i znikanie wroga (`F.fxDelay`, `F.hitDelay`), żeby obraz zgrał się z lotem.
- Zdarzenia silnika używane przez obraz: `skill`, `hit` (`kind` = id umiejętności), `arc`, `surprise`, `mark`/`markhit`, `trapset`/`trap`, `hshield`/`hshit`, `coffee`/`coffee2`, `echo`, `meeting`, `shred`, `gust`, `cauldron`, `overdrive`.
- Nic z tego nie dotyka silnika ani wejść. `REDUCED` (ustawienie „Animacje”) wyłącza efekty; zostają liczby.

### 20 nowych umiejętności (`data.js` → `SKILLS`, 44 razem; kafelki `skill` w `TILES`, pula 156; `RUN_V = 14`)
Rosołowa Fala, Lawina Segregatorów, Zwarcie w Biurze, Dziobanie Seryjne, Jajo z Niespodzianką, Wypowiedzenie, Audyt Wewnętrzny, Bonus Kwartalny, Rosół Ostateczny (obrażenia); Zamrażarka Ręczna, Spotkanie bez Agendy, Wicher Skrzydeł, Pułapka na Szczura (kontrola); Gniazdo Tarczy, Przerwa Kawowa, Kocioł Zemsty, Zupa Dnia (obrona i leczenie); Kogucia Pobudka, Kurze Echo, Przyspieszony Obieg (wzmocnienia). Każda ma 2 Mutacje.
- Nowe mechaniki w `sim.js`: łańcuch (Zwarcie), opóźniony cios i znacznik (`e.mark`, Wypowiedzenie), obniżenie Pancerza z przywróceniem (`shredAmt/shredT`, Audyt), odczyt Ziaren (`loadout.coins`, Bonus), pauza ataku wroga (`pauseUntil`, Wicher), pułapka (`trapUntil`), tarcza bohatera (`hshield`), leczenie z opóźnieniem i unik (`coffee`), kontratak ogniem (`thornFireUntil`), bonus szybkości (`soupUntil`), bonus obrażeń i krytyka (`buffUntil`), echo (`echoLeft/echoUntil`; efekt umiejętności jest funkcją `run` w `useSkill`), skracanie cooldownów, ogłuszenie jednego wroga (`stunOne`), zamrożenie na czas (`freezeFor`), podatność (`vulnUntil`).
- Balans (bot, 1500 runów): Pełny palnik 0: 39,7% (bez nowych 38,4%), palnik 1: 34,7%, Szybki: 50,8% (50,2%). Bot dostał logikę użycia nowych umiejętności w `botInputs` (`dev/sim-balance.mjs`); bez niej nowe kafelki byłyby martwe (15% wygranych). Po pierwszym pomiarze osłabione: Pułapka, Rosół Ostateczny, Gniazdo Tarczy; wzmocnione: Echo, Zamrażarka, Przyspieszony Obieg, Rosołowa Fala, Bonus Kwartalny.
- Testy: `etap 4: …` w `bulgot.suite.js` (268 testów serwera) i `dev/e2e-walka.mjs` (scena, plakietki, kafelki, animacje; z listą id sprawdza, że animacje nie sypią błędami: `node dev/e2e-walka.mjs <katalog> grad,pianie,…`).

## 23. Zestawy 2.0: progi 2/3/4/6, Nadwyżka, konflikty i synergie (2026-11-23)

- **Progi**: `SET_STEPS = [2, 3, 4, 6]`; każdy zestaw ma `b2 b3 b4 b6` i `x` (Nadwyżka: stały bonus za każdą sztukę ponad 4, od 5. sztuki). Liczy je `stats.js` (`heroStats`). Legendy z `sets: ['rambo','rambo']` liczą się za 2 sztuki.
- **Powiązania** (`SET_LINKS` w `data.js`, stan: `activeLinks()` w `stats.js`): klucze `set:<zestaw>` lub `tag:<żywioł>`; znaczniki liczą przedmioty i umiejętności razem (`elemCounts`). Konflikty (od 3 po obu stronach, zdejmuje je mediator z `fix`): Ogień kontra Lód (zawiesza progi 4 i 6 Rosołowych i Chłodniczych, Szok Termiczny +100%; mediator Termos), Zamrożone Gniazdo (jaja o 20% wolniej; Feniks), Brud kontra Garnitur (-10% Ataku; Złoty Spadochron), Wieś kontra Biuro (Odsetki o połowę; Kompostownik). Synergie (od 2 po obu stronach): Twarde Jajko, Gorączka Zakaźna, Mroźna Kruchość, Kurnik, Wojsko Żywi się Chlebem, Krwawy Rosół.
- **Silnik** (`sim.js`): `okrzykN` (liczba Okrzyków), `volley` (Armia Jednego Kurczaka: pierwszy i co piąty zwykły atak to krytyk), `szokMult`, `feverPlus`, `brittleCut`, `burnBleed`; `rules.js`: `interestPlus` (limit Odsetek). `RUN_V = 15`.
- **Klient**: `setChipsHTML` (kropki z progami 2/3/4/6) i `linkChipsHTML` (pigułki ⚔ konflikt, ☮ zdjęty, ✚ synergia, podpowiedź `data-tipk="link:<id>"`), `tip.js` → `linkTip`.
- **Balans** (bot): pełny Pyrtek ok. 38% bez zmian, buildy tematyczne +1–2 pp. Testy: 3 nowe w `bulgot.suite.js` (`zestawy: ...`).

## 24. Rozwidlenie Korytarza po przestrojeniu (2026-11-23)

- **Zwykłe drzwi**: darmowy Odpoczynek na wejściu (leczy jak zwykły, nie zużywa odpoczynku rundy; odpowiedź `choose` zwraca `healed`).
- **Ryzykowne drzwi**: elitarny wróg (`doorHp` 161%, `doorAtk` 124%), **bez leczenia po wygranej**, łup to wybór 1 z 3 rzadkich kafelków albo `doorCoins` = 10 Ziaren (`bonus {i: -1}`; tylko po ryzykownych drzwiach).
- Cel balansu: różnica wygranych `--doors always` vs `never` ok. ±2 pp (po zmianie: szybki 48,4 vs 47,3%, pełny 36,4 vs 34,3%; przed: 38,2 vs 33,5% w pełnym).
- **`RUN_V` zostaje 15** (zmiana nie unieważnia trwających runów). Stare runy z nagrodą `coins` nadal ją dostają (zgodność wsteczna w `fightFinish`).

## 25. Memiczne kurczaki „na hardkorze” (2026-11-23)
10 nowych postaci (razem 24), każda ma jedną wielką wadę. Dane w `CHARS` (`data.js`), skróty cech w `text.js` → `CHAR_PERKS`, grafika w `art.js` (`GIGACHAD`…`SIGMA` w `NEWBODY`), odblokowania w `UNLOCKS`/`profile.js`, rosoły `c-<id>` w `SOUPS`.
- **Gigachad Bez Nóg** (`skillSlots: 1`, `maxSkillsOf`): +110% Ataku, -50% szybkości, -25% Życia, bez nóg i z jednym slotem umiejętności. Odblokowanie: trafienie za 100.
- **Pan Jajeczko**: 1 punkt życia (`hpPct -98`), 75% uniku, +150% Ataku, +30% szybkości. Odblokowanie: 10 zakończonych runów.
- **Kurczak Kryptowalutowy** (`crypto: [-55, 55]`): co piętro `allPct` losowo z ziarna runu (`loadout.seed` + `floors`, deterministyczne). Odblokowanie: 150 Ziaren naraz.
- **Kogut Alkoholik**: +30 krytyk, +120 siły krytyka, -35% szybkości, -25% Życia. Odblokowanie: 10 przegranych runów.
- **Kurczak Wegan**: `restHalf` i -8 pkt proc. leczenia po rundzie, -25% Życia, -15% Ataku. Odblokowanie: wygrana w obu trybach.
- **Baba z Targu**: +25 Ziaren, ale `buyDisc -60` (kupuje drożej), -35% Ataku, -30% Życia. Odblokowanie: 80 Ziaren naraz.
- **Kurczak Influencer**: +30 krytyk, +100 siły krytyka, -45% Życia, -25% Ataku. Odblokowanie: 5 Odznak w runie.
- **Kurczak Skibidi** (`randomSkill: 2`): 2 losowe umiejętności na start, -45% Życia, -25% Ataku. Odblokowanie: 100 użyć umiejętności w runie.
- **Emeryt Janusz**: -65% szybkości ataku, lekki pancerz i regeneracja. Odblokowanie: runda 15 w pełnym.
- **Kurczak Sigma Solo** (`noSets`): zestawy i powiązania nie działają, -10% Ataku, -15% Życia, -10% szybkości. Odblokowanie: 3 bossy w jednym runie.
Balans (bot, tryb szybki, Pyrtek ok. 47%): Gigachad 10%, Jajeczko 5%, Krypto 13%, Alkoholik 17%, Wegan ok. 10%, Baba 9%, Influencer 11%, Skibidi 17%, Emeryt 24%, Sigma 17%. `RUN_V` bez zmian (nic się nie zmienia w istniejących postaciach).

## 26. Dodatkowe rundy: Gruszka (piętro 3) i Pipsztal (piętro 6) (2026-11-23)
Po wygranej walce na piętrze 3 i 6 (oba tryby, nie w Dogrywce) pojawia się **opcjonalna** runda dodatkowa (faza `event`, `pending.kind = 'extra'`, `choose 0` = walka, `1` = odpuszczam). Dane: `BOSSES.gruszka` i `BOSSES.pipsztal` (`extra: true`, `slot: null`), `EXTRA_AT = {3, 6}`, `EXTRA_DOG` (pies Pipsztala, Lakuś), `RULES.extraCoins` (8 Ziaren) i `extraLoot`, `MODES.*.extraPct` (mnożnik życia i ataku: szybki 80/90, pełny 90/92).
- **Życie**: walka zaczyna się z życiem po poprzedniej walce. Leczenie za piętro (`pending.heal`) dostajesz dopiero po dodatkowej rundzie (albo po odwrocie); odpoczynek przed nią jest wyłączony (`rest` zwraca kod `extra`).
- **Nagroda za wygraną**: +8 Ziaren i łup (wybór 1 z 3 legendarnych statystyk), potem zwykły ciąg po piętrze (Odznaka po bossie/elicie, oferta bonusowa, następne piętro; `winTail`). **Przegrana kończy run** jak każda walka. Wynik dodatkowej rundy ląduje w ostatnim wpisie dziennika (`log[-1].extra`), bez dublowania piętra.
- **Gruszka** („Mędrzec z Patykiem”, owoc z charakterem, dragon staff Claw flow-arts): mocna, `idle: 20`, poniżej 40% życia szał. Teksty w 3 aktach (`T.gruszkaLine`): otwarcie na starcie walki (roast słabych stron/kontekstu buildu, kontrast żywiołu), przerywnik przy szale (`phase`) i puenta po dodatkowej rundzie w dymku nad bossem. Końcówki staffa kontrastują z dominującym stylem buildu gracza (ogień↔lód, mróz↔ogień, trucizna↔odtrutka, krew↔opatrunkowy/złoty, mix↔domyślny niebieski); animacje staffa są tylko wizualne. Wygrana gracza: stałe poddanie „Tym razem nafarciłaś.....”.
- **Pipsztal** (kurczak w czarnym dresie, złoty ząb, nóż): mechaniki `stunhero` (co 7 s ogłusza bohatera na 1,2 s: bez ataków i umiejętności; `Fight.heroStunUntil`, zdarzenie `herostun`) i `pet`. Pies Lakuś (`EXTRA_DOG`, `minion`) stoi pierwszy, jego trafienia spowalniają ataki bohatera (`slow`); boss pada razem z psem.
- Silnik: `setup.extra` = id bossa, `setup.boss = null`, ale wróg ma `boss: id`, więc klient rysuje go jak bossa. Widok: `view().extraNow`. `RUN_V = 16`.
- Balans (bot, `--extra never|always|smart`, `--extrahp`, `--xg hp,atk`, `--xp hp,atk`): wygrane w dodatkowej rundzie przy ≥60% życia: szybki Gruszka ok. 70%, Pipsztal ok. 74%; pełny Gruszka ok. 59%, Pipsztal ok. 48%. Test e2e: `dev/e2e-extra.mjs`; testy serwera: „dodatkowe rundy” w `bulgot.suite.js` (reszta testów wyłącza `EXTRA_AT`).

## 27. Audyt balansu (2026-11-23)
Pełny audyt: 100 runów graczy z `../analizy-bulgot` (Kurczak, Zdzichu, asyplus, Polendwica; 80% na palniku 5) plus bot (`dev/sim-balance.mjs`, 400 runów na konfigurację: 24 postacie × szybki/pełny × palniki 0/2/4/5). `RUN_V = 17`. Wnioski i zmiany:
- **Rozrzut postaci** (średnia wygranych bota, palniki 0/2/4, oba tryby): rdzeń 14 postaci miał 22–53% (SD 8,4), po zmianach 32–40% (SD 2,7). Postacie memiczne: średnio 4,8% → 20,6% (przedtem 3–9%, teraz 14–24%). Wszystkie 24: 20,5% → 29,2%.
- **Postacie** (dane w `CHARS`, skróty w `text.js` → `CHAR_PERKS`; przy okazji poprawione stare, błędne liczby skrótów Gigachada, Jajeczka, Krypto, Emeryta, Sigmy i Skibidi): Pyrtek +7% Ataku i Życia (był bez bonusów, najsłabszy w rdzeniu), Zjarany regeneracja 20 → 14 (był 53%), Kwoka +12% Życia (było +20%), Lodziarz 15% Mrozu i -25% szybkości, Pielęgniarka regeneracja 0,8 / s i leczenie +5 pkt proc., Dinozaur bez kar przed wykluciem, Wróżka +30 Szczęścia i +8% Ataku bez kary do Życia, Stażysta -22% na start i +5% za piętro do +40%, Barista -25% Życia i -5% Ataku, Rzeźnik -5% Ataku, Mutant -15% Życia. Memiczne: Gigachad -25% szybkości i -10% Życia, Pan Jajeczko 3 punkty życia i Gniazdo Zapasowe na start (`startTiles`), Krypto kurs od -30% do +55%, Alkoholik -25% szybkości i -15% Życia (bez kary do Ataku), Wegan tylko -10% Życia i połowa leczenia z Odpoczynku, Baba drożej o 30% i -12% Ataku i Życia, Influencer 35% krytyka, -25% Życia, -15% Ataku, Skibidi -25% Życia i -12% Ataku, Emeryt -50% szybkości, Sigma +3% Ataku i Życia (bez zestawów).
- **Kafelki** (`power` w `dev/analiza-kart.mjs` i wygrane bota z kafelkiem przyznanym na starcie: `--grant id@1`): Ostrogi Bojowe i Kolczatka dawały 66–69% wygranych przy bazie 20% (płaskie obrażenia krwawienia na niskim Ataku), teraz `bleed` 1 / s na stos; Siewnik +1 Ataku co drugą wygraną rundę (stats.js: `Math.ceil(bonusAtk / 2)`, 53% → 40%); Zakazana Pasza +9% (było +12%); Młocarnia dostała +8% Ataku (była martwa, 21% = baza); Szklane Skrzydło +100% Ataku i -40% Życia (było 6% wyborów graczy), Dieta Cud +20 Pancerza i -25% szybkości, Pakt z Lisem -25% Życia; Pierze Weterana rośnie poniżej 60% Życia (było 40%).
- **Wydarzenia, których gracze nie wybierali** (wybrane z ofert: Hazard 0 z 18, Automat 1 z 65, Sklepik 2 z 65): Sklepik Babci Kwoki sprzedaje za 60% ceny (`RULES.shopPct`, serwer: `shopBuy`, klient: `stageShop`), rzut w Hazardzie wygrywa się w 60% (`RULES.betPct`), opis Automatu mówi „poziomu 3”.
- **Początek gry**: wrogowie na wczesnych piętrach mają +20% życia (`MODES.*.early.hp` 135 → 120): 32% śmierci graczy przypadało na piętra 2–3 (pełny), a bot ginął na 2, 3 i 6. Bot Pyrtek pełny palnik 2: +4 pkt proc. wygranych.
- **Dogrywka**: `RULES.endlessHp` 7 → 8 i `endlessAtk` 5 → 6 (średnia głębokość bota -20%; Mutant Zdzicha doszedł do piętra 84, Dinozaur do 64).
- **Testy**: w `bulgot.suite.js` Pyrtek jest neutralnym wzorcem (`D.CHARS.pyrtek.fx = []`), jego prawdziwy bonus sprawdza test „audyt balansu”. 278 testów serwera.
- **Czego bot nie pokazuje**: ludzie na palniku 5 wygrywają ok. 14% (11 z 80 runów; bot ok. 5%), bot nie odwzorowuje głębokich runów z setkami kafelków. Narzędzia: `dev/sim-balance.mjs --grant`, `--endless`, `dev/analiza-kart.mjs --all`.
- **Dodatkowe rundy: poprawka po analizie partii „test1” (2026-11-24, `RUN_V = 18`)**: gracze wygrali 0 z 5 dodatkowych walk (Gruszka i Pipsztal, każda przegrana kończy run), a bot na palniku 5 przy ≥60% życia tylko 42–51% (Gruszka) i 18–29% (Pipsztal): dodatkowe rundy były strojone na palniku 0 (70–74%), a bossowie dodatkowi dostawali pełne premie palnika (`bossHp`, `bossAspd`). Teraz `buildSetup` pomija je dla dodatkowych rund, a premie palnika dla zwykłych wrogów liczy w połowie, w trybie pełnym `extraPct` 80/90 (było 90/92). Bot przy ≥60% życia: Gruszka 68–90%, Pipsztal 38–62% (palnik 0 i 5).

## 28. Panel boczny, Dziobnięcie, okólnik jako pasek (2026-11-24)

Przebudowa panelu bocznego po wyborze właściciela (wariant D4 z `archiwum/propozycje-uklad/`, makiety i skrypty zrzutów w tym folderze):
- **Karta bohatera**: portret z pierścieniem życia, zwierzak przyczepiony do portretu, ikony zestawów po bokach (kontur w kolorze progu: brąz 2, srebro 3, złoto 4; kamienie milowe różowe), trzy kółka umiejętności niżej i większe, rząd powiązań zestawów i odznak. Zamiana kolejności umiejętności: przeciąganie albo ←/→ na kółku.
- **Statystyki** w jednej kolumnie w grupach Ofensywa / Obrona / Inne: ikona, pełna nazwa, mikropasek, liczba i jednostka w stałych kolumnach. Szybkość ataku to procent (164% = 1,64 uderzenia na sekundę), Moc Dziobnięcia procent (245%), Regeneracja zostaje „1,6 / s”. Paski Atak/Obrona są obok siebie nad listą.
- **Okólnik** jako stały pasek pod tytułem piętra z informacją, ile twoich kafelków dotyczy (Oszczędności Energii: Ogień i Lód, Praca Zdalna: leczenie, Wyjazd Integracyjny: aktywne zestawy). Kafelki, których dotyczy, mają niebieską poświatę. Zasady okólników bez zmian.
- **Nazwy**: Kurza Fortuna → **Dziobnięcie**, Moc Fortuny → **Moc Dziobnięcia**, trafienie krytyczne → **mocne dziobnięcie**, umiejętność Dziobnięcie Szału → **Szał Dziobów**. Pies Pipsztala ma na imię **Lakuś** (`EXTRA_DOG.name`). Zmienione tylko napisy (klucze w kodzie bez zmian, `RUN_V` bez zmian).

## 29. Hordy i fale, bossowie dopasowani do buildu, 12 postaci-wyzwań (2026-11-24)

`RUN_V = 19`. Trzy zmiany jednej aktualizacji (decyzje właściciela: limit wrogów 5 + 2 za towarzysza, wielu wrogów tylko w nowych szablonach, wejście mieszane, adaptacja od palnika 0 ze skalowaniem, 12 bardzo wyrazistych postaci).

### Hordy i fale
- Nowe szablony pięter `horda` (waga 12, 62% Życia i 78% Ataku wroga) i `armia` (waga 8, od strefy II, dowódca 150% Życia plus świta po 38% Życia i 50% Ataku). Reszta pięter bez zmian.
- Limit wrogów w jednej walce: `enemyCap(run) = RULES.foeCap (5) + RULES.foePerPet (2) × towarzysze` (dziś najwyżej 1 towarzysz, więc 5 albo 7). Horda ma 4 + strefa (+1 z towarzyszem), Armia pełny limit.
- Wejście mieszane: pierwsza grupa od razu (połowa Hordy, dowódca z dwoma wrogami w Armii), reszta falami po `RULES.waveSize` (2) co `RULES.waveGap` (60 ticków = 6 s). W setupie wróg z polem `arrive` (tick) czeka w `Fight.pending`; `spawn()` dodaje go z zegarami względem bieżącego ticku i `RULES.waveIdle` (1 s bez ataku). Gdy plansza jest pusta, najbliższa fala wchodzi od razu. Zwycięstwo dopiero po ostatniej fali. Klient: zdarzenie `arrive` (jak `summon`, plus baner „Nadciąga kolejna fala!”), układ 6 i 7 jednostek w `ENEMY_LAYOUT`.
- Pomiar bota (pełny, palnik 2): Horda i Armia ok. 90% wygranych, strata życia 11–18%. `dev/sim-balance.mjs --tpl` pokazuje wyniki wg szablonu.

### Bossowie, elity i dodatkowi bossowie dopasowani do buildu
- `buildProfile(run)` (rules.js) liczy punkty stylów: ogień, mróz, Salmonella, krew, mocne dziobnięcia, Pancerz, leczenie, umiejętności, jaja. Wygrywa najsilniejszy powyżej progu 4,5. Czysta funkcja wyposażenia, bez losowania.
- `counterPlan(run, kind)` wybiera kontry (`COUNTERS` w data.js): Straż Pożarna (ogień), Piec Przemysłowy (mróz), Płukanie Żołądka (Salmonella), Apteczka Zakładowa (krew), Kask Ochronny (mocne dziobnięcia), Wiertło Dyrektora (Pancerz), Nożyce Budżetowe (leczenie), Cisza w Biurze (umiejętności), Wielka Patelnia (jaja) i Świta Zarządu (pomocnicy, gdy build nie ma wyraźnego stylu albo jako druga kontra bossa od palnika 3).
- Kontra uruchamia się jednorazowo, gdy wróg spadnie poniżej progu Życia (`at`: boss 50% na palnikach 0–2, 55/60/65% na 3–5; druga kontra bossa przy 30%). To stan symulacji, nie losowanie, więc powtórka walki na serwerze jest zgodna. Każda kontra jest czasowa (`dur`), więc zawsze zostaje okno na odpowiedź. Przykład ognia: wróg leczy się, `noUntil.burn` blokuje Oparzenie na czas okna, wchodzą Strażacy.
- Skalowanie: `COUNTER_K` = 45/52/58/64/70/75% bazowej siły i długości na palnikach 0–5, razy `COUNTER_SLOT_K` wg miejsca bossa (Brojler ×0,5, Skubarka ×0,8, Prezes ×1: pierwszy boss zabijał 40% wszystkich partii na palnikach 4–5, więc dostał najlżejsze kontry); elita ×0,4 (jedna kontra, bez kontr na wczesnych piętrach), dodatkowy boss ×0,3 (bez pomocników i bez kontry, gdy build nie ma stylu). Bossowie z własnymi pomocnikami (mech `summon`) nie dostają Świty. Pomocnicy kontr mają 45–60% statystyk pomocnika; Świta staje za bossem (nie zasłania go), Strażacy przed nim.
- Widok (`view().intel`) zapowiada tylko nazwę stylu („Zarząd cię obserwuje. Widzą, że grasz na: Ogień”), bez kontry. Klient: zdarzenie `counter` (baner z ikoną, nazwą i opisem).
- Efekt balansu (bot, pełny, Pyrtek bez stylu, 400 partii): palnik 4 29% → 20%, palnik 5 13% → 4–5%. Same kontry bossów kosztują na palniku 5 ok. 8 pp, hordy ok. 1,5 pp (rozkład: `NOCTR`/`NOBOSS`/`NOHORDE` w tymczasowych testach). Zjarany (build ognia) traci najwięcej, co jest zamierzone.

### 12 postaci-wyzwań
Aktywne (`CHAR_IDS`): Pyrtek, Zjarany Kurczak, Kurczak Barista, Gęś Księgowa, Kogut Rzeźnik, Kurczak Monocykl (id `gigachad`, dawniej „Kurczak na Jednej Nodze”), Pan Jajeczko, Emeryt Janusz oraz nowi Inspektor Sanepid, Nioska Wanda, Kogut Związkowiec i Kurczak Pacyfista. Pozostałe 16 ma `retired: true`: zostają w `CHARS` (historia, ranking, zapisy), ale nie da się nimi zacząć runu, nie odblokowują się, nie liczą się w „Cała Zagroda” i znikają z list klienta. Ich osiągnięcia `a-<postać>` są ukryte.

| Postać | Obietnica | Cena |
|---|---|---|
| Kurczak Monocykl | 1 slot, umiejętność ×2,5 mocy, −30% cooldownu, +15% Ataku (`skillPow`) | −10% szybkości i Życia, reszta slotów martwa |
| Pan Jajeczko | 3 Życia, 75% uniku, +150% Ataku; każdy unik +5% Ataku w walce (maks. +50%, `dodgeAtk`) | pierwszy cios kończy walkę |
| Kogut Rzeźnik | Krwawienie przy każdym ataku; zabicie krwawiącego leczy 5% (`bleedKillHeal`) | −10% Życia, −5% Ataku |
| Gęś Księgowa | +1% Ataku za 5 Ziaren (maks. +25%, `coinAtk`) | −10% Ataku, wydane Ziarno to utracona moc |
| Kurczak Barista | +5% szybkości za każdy cios w walce (maks. +60%, `ramp`) | −20% Życia, zimny start |
| Emeryt Janusz | każde 4 Pancerza = +3% Ataku (maks. +45%, `armorAtk`) | −35% szybkości |
| Inspektor Sanepid | 25% Salmonelli; 5+ stosów = wróg +25% obrażeń i −20% szybkości (`sanepid`) | −20% Ataku, −10% Życia |
| Nioska Wanda | start z Tykającym Jajem, jaja bija wszystkich i rosną 4% za piętro (`eggGrow`), Jajeczny +1 sztuka (`setBonus`) | −15% Ataku |
| Kogut Związkowiec | wrogowie startują ogłuszeni 1,8 s (także fale, `strike`), +25% obrażeń w ogłuszonych (`vsStun`) | −20% Ataku, −12% Życia |
| Kurczak Pacyfista | zero zwykłych ataków (`noAttack`), umiejętności +30% mocy i −40% cooldownu, Oparzenie/Salmonella/Krwawienie +60% (`dotPct`), towarzysz +60% (`compPow`) | bez ataku |

Odblokowania nowych: Sanepid (pokonaj Brojlera), Wanda (wyklucie w Wylęgarni), Związkowiec (Pełna Kurza Seria), Pacyfista (60 użyć umiejętności w runie). Mechaniki w `stats.js` (nowe klucze `S.*`) i `sim.js`. Testy: `bulgot.suite.js` (284), e2e: `dev/e2e-postacie.mjs`.

## 30. Poprawki po analizie wygranej partii test1 (2026-11-24, `RUN_V = 20`)
Podstawa: analiza partii `test1` (Kurczak Monocykl, pełny, palnik 5, Dogrywka do piętra 30). Zmiany:
1. **Arena Duchów**: duch z krótkiego runu nie trafia na późne piętra (`ranks.js` → `ghost-pick`: wymagane `curve.length ≥ max(3, 70% piętra)`, od piętra 4; brak ducha = Twoje Odbicie).
2. **Postać z 1 slotem** (Monocykl; także Klątwa „Ciasne Gniazdo” przy 2 slotach): oferty nie zawierają cudzych umiejętności (`tileAvailable`), a kopia własnej wpada w `RULES.soloCopyPct` = 22% ofert (poziom 2, Mutacja). Efekt uboczny: bot z Monocyklem wygrywa znacznie częściej, więc **Monocykl ma teraz +15% Ataku** (było +35%): pełny palnik 3 / 5 / szybki palnik 3 ≈ 24 / 13 / 27% (Pyrtek 24 / 5 / 30%).
3. **Ujemny dochód** (umowy, Klątwa Podatku) zjada oszczędności zamiast przepadać (`out.upkeep`, wiersz „Koszty umów i odsetek” na fakturze).
4. **Późna gra**: od 60% runu i w Dogrywce podstawa wypłaty +`RULES.coinsLate` (2) Ziarna. Wpływ na % wygranych bota: w granicach błędu.
5. **Malejące kopie** (`RULES.copyDecay`): 5. kopia tego samego kafelka daje 80% efektu, 6. 65%, 7. i dalsze 50% (tylko efekty dodatnie, `stats.js`).
6. **Dogrywka**: skok trudności na progu (`RULES.endlessJump` = [145, 115] % życia i ataku wrogów na pierwszym piętrze ponad limit), potem jak dotąd (8% / 6% na piętro). `sim-balance --table` wypisuje „Krótkie walki (≤2 s)” dla pięter i Dogrywki (ostrzeżenie > 25%); `--rule 'k=v;k2=[1,2]'` nadpisuje `RULES` w pomiarach.
7. **Pomocnicy bossa** (stażyści Brojlera, Lakuś, Świta, Strażacy): śmierć bossa ich już nie zabija, wygrana dopiero po zabiciu wszystkich (`sim.js`). Porażka z samym pomocnikiem zgłasza `foeLeft ≥ 1`.
8. **Dziennik analizy**: wpisy rund mają decyzje (`door`, `route`, `adopt`, `arena`, `contract`, `shrine`, `pawn`, `redeem`), `companion`, `endless`; wpis runu ma Klątwy, Kurnik, trasy, towarzysza, Nemezis, Okólniki, wady, Odznaki, kafelki rosnące, `runStats`.
9. `hpHealed` → **`hpAfterHeal`** (to życie po leczeniu, nie ilość); przegrana walka też ma `reward: 0` i `hpAfterHeal`.
10. Postać `gigachad` nazywa się **Kurczak Monocykl** (w wyborze jajek „Monocykl”).

## 31. Pojedynek dla 2 osób (2026-11-24, bez zmiany silnika i `RUN_V`)

Dwóch graczy, jeden run w trybie Szybkim na wspólnym ziarnie (te same piętra, bossowie, losowania; karty ofert różnią się, gdy buildy się rozjadą, bo z puli odpadają posiadane kafelki i działa Szczęście). Pula startowa, bez Kurnika, Stażu i premii (jak Dyżur dnia). Wynik nie wchodzi do rankingu, rekordów, odblokowań ani historii.

1. **Kod i głosowanie.** Twórca dostaje kod (5 znaków), rywal go wpisuje. Obaj głosują na postać (wszystkie aktywne) i palnik (0–5), na głos mają 2 minuty. Zgoda daje wybór. Niezgoda (albo brak głosu) w palniku daje **palnik 5**, a w postaci **losową z trzech najsłabszych** (`DUEL.weak`: zjarany, sanepid, pacyfista; pomiar bota w trybie Szybkim na palniku 5, 300 partii na postać, wygrane 1,7% / 2,7% / 2,7%). Losowanie zależy tylko od kodu, więc jest identyczne dla obu; ekran pokazuje je jako automat z tekstem „Nie mogliście się zdecydować… więc została tylko padlina.”. Potem 9 s odliczania do startu.
2. **Czas.** 60 s na **wszystkie** decyzje po walce (oferta, rerolle, zakupy, wydarzenia, odznaki, łup), potem walka rusza sama (15 s na jej start). Terminy pilnuje serwer: po terminie wybiera bezpiecznie za gracza (pierwszy zwykły kafelek, drzwi zwykłe, odwrót z dodatkowych rund i Areny, wyjście ze sklepiku) i rozlicza walkę bez wejść. Bez faktury po walce (liczy się czas).
3. **Zwycięzca.** Więcej wygranych pięter, a przy tym samym piętrze więcej **zadanych obrażeń** (suma ze wszystkich walk, także z przegranej). Gdy oboje ukończą 10 pięter, rozstrzygają obrażenia. Mecz kończy się, gdy oboje skończyli albo jedno odpadło, a drugie ma już więcej pięter. Prezes pokonany kończy run wygraną (bez Dogrywki). Poddanie to koniec runu, brak stawienia się (90 s po starcie) to walkower.
4. **Nagroda.** Na razie tylko pełnoekranowe okno dla obu graczy: „Kurczak obiecał podwyżki… po nowym roku. (Nagrody za wygranie zostaną wypłacone w Ziarnach na podsumowaniu rocznym firmy.)”.

Kod: `duel.js` (czysta logika, `autoStep`), `ranks.js` `duel()` (stan `du:<kod>`, `dp:<gracz>`), `player.js` (`duel`, `start {duel}`, `duelTick`, `alarm`), klient `ui/duel.js`. Protokół: `.claude/context/protocol.md`. Testy: `bulgot.suite.js` („Pojedynek…”, 5 testów) i `dev/e2e-pojedynek.mjs`. W trybie `?local=1` jest jeden gracz, więc pełny pojedynek działa dopiero na wdrożonym serwerze (test e2e gra rywala przez `api.js` `devRanks`).

## 32. Uporządkowanie statystyk bohatera i kontry od palnika 4 (2026-11-25, `RUN_V = 22`)

Decyzje właściciela (plan i makieta: `propozycje-statystyki/`):
- **Atak i Obrażenia scalone w jeden Atak.** Znika statystyka `dmg` (i rodzina kafelków `obrazenia`: Nadpiłowany Dziób, Dziób Szlifowany, Ostry Dziób, Dziób Prezesa; rodzin statystyk jest 8, pula kafelków 152). Kafelki i bonusy z „% obrażeń” (Opaska Rambo, Krawat, Nadgodziny, Spojrzenie Rambo, Nadwyżka zestawu Rambo) dają teraz „% Ataku”. Warunkowe bonusy (vs Mróz, Nadgodziny w walce itd.) zostają mechaniką w sim.js, nie statystyką.
- **Dziobnięcie to jedna statystyka (szansa).** Siła mocnego dziobnięcia jest stała **×2** (`BASE.critMult = 200`, było 150 i premie). Kafelki z Mocą Dziobnięcia przeliczono na szansę: Okulary Aviatory +4%, Dziób Mistrza +15%, Spojrzenie Rambo +21%, Sokole Oko (3× Czujne Oko) +8%; rodzina Oko: 3/7/17/26% (było 5/12/28/44). Dziób Brzytwa (3× Ostry Dziób) usunięty razem z rodziną. Postacie wycofane Alkoholik i Influencer tracą tylko premię do Mocy.
- **Panel statystyk:** 8 stale widocznych wierszy (Atak, Szybkość ataku, Dziobnięcie / Życie, Pancerz, Unik, Regeneracja / Szczęście); szybkość w uderzeniach na sekundę („1,3 / s”), obok wartości zielona premia ponad bazę (czerwona kara), w podpowiedzi baza + premie = suma. `text.js` (`statValue`, `statBonus`, `fmtPerSec`), `tip.js`, `ui/side.js`.
- **Kontry bossów i elit tylko na palnikach 4 i 5** (`RULES.counterFrom = 4`): niższe palniki bez kontr, bez Świty Zarządu i bez zapowiedzi stylu (`view().intel`). Skala siły na 4 i 5 bez zmian (`COUNTER_K` 70% i 75%). `buildProfile`: styl „mocne dziobnięcia” liczy samą szansę, `(crit − 9) / 3,6`.

Pomiar bota (pełny, 400 partii na komórkę, ±2 pp; `.claude/context/balans-stan.md`): palnik 4 średnio z 19,2% do 22,0%, palnik 5 z 5,7% do 6,1%, palnik 3 z ok. 24,7% do 32,6% (brak kontr, zgodnie z decyzją). Styl na dziobnięciach (`--arch crit`, palnik 4) 16,8% wobec 22,8% dla bota bazowego, więc nie jest przesadzony.

Pułapka: `dev/lib-power.mjs` (ocena kafelków przez bota) używał `S.dmg`; po usunięciu statystyki dawał NaN i wygrane bota spadały do ~0%. Nowe narzędzia tego typu nie mogą czytać nieistniejących pól.

## 33. Fabuła: intro, radiowęzeł, Prezes Rosołowski, epilogi, porażka (2026-11-25, bez zmiany silnika i `RUN_V`)
Cała warstwa to klient (czysty obraz): teksty i dane w `fabula.js`, ekrany w `ui/windows.js` (intro), `ui/end.js` (oferta, epilogi, porażka), `ui/run.js` (`floorKronHTML`), `ui/fight.js` (interkom na planszy bossa), `ui/home.js` (teczka). Zatwierdzone teksty i szkice: `propozycje-fabula/` (`teksty.md`, `index.html`).
- **Kanon:** narrator Kronikarz, Korporacja Rosołowa S.A., bohater domyślny Pyrtek, antagonista **Prezes Rosołowski** (dawniej „Prezes Rosołu”; zmiana tylko w `text.js`, dane serwera `BOSSES` bez zmian).
- **Intro:** (wymuszone u wszystkich graczy: `INTRO_VER` w `fabula.js`, flaga `bulgot:intro` musi równać się tej wersji; pojedynek flagi nie ustawia) pierwszy run scena `introSceneArt` (kamera jedzie od bramy do biura Zarządu, 5 zdań Kronikarza, bohater idzie z kamerą; przycisk `introgo`: „Pomiń ▸” → „Zaczynamy”). Kolejne runy: jedno zdanie w toaście (`startIntro`). Bez animacji lista zdań.
- **Radiowęzeł:** co drugie zwykłe piętro zamiast linii Kronikarza (`radioLine`, 15 komunikatów na strefę, w strefie 3 co trzeci to wtrącenie Prezesa). Klasa `.kron.radio`. Komunikat do ok. 90 znaków (dłuższe zawijają się i psują `e2e-uklad`).
- **Interkom Prezesa:** na planszy bossa (`bossIntro`) portret `prezesArt` i jedno zdanie (`PREZES_INTERKOM`), plansza trwa o 1,1 s dłużej.
- **Zakończenie:** po wygranej oferta awansu PO walce (`showOffer`): „Uciekam” → epilog postaci (`TECZKI[id].ucieczka`), „Przyjmuję awans” → wspólny tekst plus dopisek postaci. Wybór tylko zmienia tekst epilogu i tytuł (WOLNOŚĆ! / AWANS!), serwer go nie zna. Stopka maila jako napisy końcowe.
- **Teczka pracownicza:** `teczkaHTML` na ekranie wyboru postaci (tylko odblokowane), 12 aktywnych postaci w `TECZKI`.
- **Porażka:** „Pracownik nr N zakończył współpracę na piętrze X” (licznik `bulgot:prac` od 4812) plus puenta wg strefy/bossa (`porazkaTekst`, pula z ostrymi i starymi `LOSE_LINES`). Ostatnia śmierć (`bulgot:lastdeath`) wraca jako „ślad poprzednika” w radiowęźle piętra 2 następnego runu; wygrana kasuje ślad.
- **Testy:** `start`, `koniec`, `uklad`, `smoke`, `pojedynek`, `ksiega`, `jeszcze`, `podpowiedzi`, `kasyno` zielone. Stare, niezwiązane błędy: `e2e-walka` (2), `e2e-nowosci`, `e2e-faktura` (filtr po postaci), `e2e-staz`; `e2e-uklad` bywa niestabilny (ok. 40% uruchomień, także bez zmian).

## 34. Patch 1.1 „Mniej drzwi, więcej decyzji” (2026-11-25, `RUN_V` 23)
Numeracja wydań zaczyna się tu: stan po statystykach, Kurniku od 20. poziomu i fabule = Patch 1.0. Numer widać na ekranie startowym (`text.js` `PATCH`).
- **Górny pasek:** bez pigułek „Okólnik” i „Pełny” (tryb widać po liczniku `/10` albo `/20`). Okólnik jako mechanizm bez zmian: losowany na starcie, widoczny nad kafelkami. Timer pojedynku (`#dutop`) zostaje.
- **Drzwi usunięte całkiem** (Rozwidlenie Korytarza z sekcji 24): faza `door`, `isDoor`, ryzykowny wróg, łup „rzadki kafelek albo 10 Ziaren”, darmowy odpoczynek, `MODES.*.doors`, `RULES.doorCoins/doorHp/doorAtk`, osiągnięcie `a-rozwidlenia` (`completion` liczy tylko istniejące osiągnięcia). Zostają Trasy. Piętra po dawnych drzwiach to zwykłe piętra (mogą mieć szablon, mogą trafić na nie Nemezis i Arena).
- **Siła (płaski Atak):** rodzina `sila`, klucz `atkT` w dziesiątych częściach Ataku (`stats.js`: Atak = round(((baza + atkFlat) × 10 + atkT) × (100 + premie %) / 1000)), czyli płaska premia liczy się przed procentami. Poziomy: Pazurek z Taśmy 0,4, Pazur Hodowlany 1, Szpon Brygadzisty 2,2, legendarny Szpon Rosołowego Króla 3,6 (łup z bossa); próg 3 szponów: +2 Ataku. Przedmioty: Hantle z Kantyny (+2,4 Ataku, −20% szybkości), Kolczasta Obroża (+1,2 Ataku, +6% krytyku), Żądło Pracownika Miesiąca (+2 Ataku i +10% Ataku), ryzyko Nasiona Wściekłości (+4,8 Ataku, −15% Życia). Wartości stroiła symulacja (pełne wartości ×1 dawały +10 pp, ×0,6 nic nie dawały).
- **Krytyk ponad 100%:** szansa ucięta do 100, nadwyżka (`critRaw − 100`) daje +1 pkt siły dziobnięcia za każde `RULES.critOverPer` (3) pkt, najwyżej +`critOverMax` (50), czyli ×2 → ×2,5. `heroStats` zwraca `critRaw` i `critMult`; panel pokazuje surową wartość (np. 134%), podpowiedź wyjaśnia przeliczenie.
- **Zlewanie z wyborem (B):** zlew poziomu 2 → 3 może być „przegrzany” (`upgrade(run, id, hot)`, akcja `upgrade {id, hot}`): kafelek poziomu 3 dostaje wadę fabryczną jak w Wadliwej Partii (+`flawBoost`% dodatnich efektów od razu, losowa wada ujawnia się po następnej walce). Zlew 1 → 2 bez wyboru, zawsze darmowy. Bot symulatora zlewa tylko „czysto”.
- **Hub gracza (wariant A):** większy kurczak wypełniający kółko (bez zielonego pierścienia życia), pasek życia obok imienia, mały przycisk Odpoczynku w rogu (ta sama akcja `rest` i warunki co przycisk na scenie, który zostaje), 3 umiejętności na całą szerokość, zestawy jako pigułki z nazwą, statystyki w jednej kolumnie z paskiem 10 segmentów, kafelki pogrupowane na Legendarne, Przedmioty, Statystyki, Ryzyko, ocena „Wobec strefy” w jednej linii.
- **Podgląd zmiany statystyk:** `view().preview` (tylko w fazach oferty, bonusu i łupu) = różnice 8 statystyk po wzięciu każdego kafelka z bieżącej oferty (bez umiejętności i wydarzeń; nie uwzględnia ewentualnej wady fabrycznej slotu i Wylęgarni). Klient (`showPreview` w `ui/side.js`) pokazuje je przy najechaniu na kartę jako ▲/▼ przy wierszach statystyk.
- **Balans (bot `smart`, pełny, 400 partii na komórkę, średnia 12 postaci, palniki 3/4/5):** punkt odniesienia `RUN_V` 22: 32,6/22,0/6,1%; po usunięciu drzwi i krytyku, bez Siły: 29,0/16,0/4,5%; z Siłą w końcowych wartościach: 34,2/20,0/6,4%.
- **Testy:** serwer `bulgot` 156 zielonych; e2e: `smoke`, `panel`, `kafelki`, `jeszcze`, `schody`, `podpowiedzi`, `ksiega` zielone. Niezwiązane z patchem (potwierdzone na stanie sprzed patcha): `e2e-staz` (Zakaz Wymian, Księga Rosołów), `e2e-nowosci` (Mgła Zarządu), `e2e-extra` (Pipsztal wygrywa w ok. 17% przy tych kafelkach, więc test jest losowy); `e2e-uklad` bywa niestabilny (walka kończy się w trakcie zmiany rozmiarów okna).

## 35. Ciekawostki końca runu: przebudowa (2026-11-25, bez zmiany silnika i `RUN_V`)
Cel: jedna, trafna obserwacja o CAŁYM runie, nie o ostatniej walce; ton złośliwego narratora i czarnej komedii (Prezes Rosołowski); wygrana tak samo mocna jak porażka. Dotyczy tylko treści: układ ekranu końca robi osobny moduł (kontrakt: `endFacts` → lista `[{ kind, text }]`, ≤ 1 element, render w `showEnd`).
- **Dziennik runu** (klient, `fakty-pamiec.js`): po każdej walce `finishFight` dopisuje wpis piętra (`floorEntry`: HP przed/po, czas, zadane/przyjęte, umiejętności, odpoczynek, Ziarna, wrogowie). Serwer ma pełny `run.log`, ale `view()` go nie wysyła, więc klient zbiera własny (`bulgot:runlog`, jeden run naraz). Brak danych = generator milczy.
- **Pamięć** (localStorage, kosmetyka bez wpływu na ranking): `bulgot:hist` (30 runów), `bulgot:floormem` (śmierci per `tryb|palnik|piętro`), `bulgot:shame` (antyrekordy), `bulgot:seen` (co pokazano; kara za świeżość), `bulgot:factn`, `bulgot:bet`. Wybrana ciekawostka zapisuje się w historii runu, więc po przeładowaniu ten sam run dostaje ten sam tekst.
- **Wybór** (`fakty.js`): generatory zwracają kandydatów `{p, cat, key, v, text}`; od `p` odejmowana jest kara za to, co gracz widział niedawno (ta sama kategoria: −45 / −30 / −15 / −6 w zależności od tego, ile runów temu); warianty tekstu omijają pokazane ostatnio; `pickFacts` bierze pierwszego powyżej `MIN_FACT` (40), a gdy brak, awaryjnego (`base` / `w_base`). Trafność przed rotacją: słaby kandydat nie wygra tylko dlatego, że dawno go nie było.
- **Kategorie:** rachunek żalu (`close`, `record`, `above`), dziobnięcia, umiejętności, odpoczynek i wejście bez życia (`weakentry`), akta zabójcy (cechy wroga z `D.ENEMIES`/`D.BOSSES`: szarża, kradzież, tarcza, wściekłość bossa, cytat; wzmianka o ogłuszeniu tylko, gdy gracz miał taką umiejętność i nie użył żadnej), cały run z dziennika (`bleed`, `skillsrun`, `norest`), pamięć pięter (`floormem_*`, `floorpb`: piętro, które zabijało, a tym razem minięte), ty kontra ty (`vs_*`, tylko ten sam tryb i palnik), rekordy wstydu (`shame_*`, od 3 runów w historii), zakład Prezesa (`bet_*`: propozycja zapisuje się tylko, gdy to ją pokazano; rozliczenie po następnym runie ma priorytet 97; tylko tekst), wygrane (`w_*`: na skraju śmierci, bez umiejętności, bez odpoczynku, po serii porażek, szybki boss, potencjał wyższego palnika). Protokół powypadkowy = warianty z `{nr}` (numer pracownika z `bulgot:prac`), tylko po porażce.
- **Pliki:** `fakty.js` (generatory, wybór), `fakty-teksty.js` (szablony `{pole}`; 2–3 warianty na kategorię), `fakty-pamiec.js` (pamięć, dziennik, `commit`). Testy: `node dev/test-fakty.mjs` (prawdziwość liczb, brak pustych pól, rotacja w 150 symulowanych runach, pamięć pięter, zakład, antyrekordy, wygrane; `--galeria` wypisuje 60 próbek do przeczytania), `node dev/test-area.mjs fakty`.
- **Pułapka:** `ui/end.js` i `ui/fight.js` importują się cyklicznie z `ui/core.js`; pamięć tworzy się leniwie (`fm()`), bo `store` bywa jeszcze niezainicjowany przy ładowaniu modułu.

## 36. Patch 1.2 „Sensowność postaci i krzywa palnika” (2026-11-26, `RUN_V` 24)
- **Krzywa palnika:** na P5 bossowie mają +20% Życia zamiast +25% (`garnekMods`), kontra pierwszego bossa jest lżejsza (`COUNTER_SLOT_K.brojler` 0,4 zamiast 0,5), dodatkowe rundy (Gruszka, Pipsztal) nie dostają kontr. `COUNTER_K` bez zmian — kontry nadal rosną z P4 do P5. `view().intel` mówi „kontra w połowie Życia” i nadal nie zdradza nazwy kontry ani ziarna.
- **Postacie:** Zjarany −35% szybkości i −5% Ataku zamiast −45/−10, a wrodzona Chmura Dymu nie liczy się już jako styl ognia w `buildProfile` (brak Straży Pożarnej za sam dym); Gęś +2% Ataku za 5 trzymanych Ziaren (cap +25% przy 60); Rzeźnik leczy 3% zamiast 5%; Emeryt +3% Ataku za 2 Pancerze; Jajeczko wskrzesza z 70% Życia i odblokowuje się za 10. piętro w pełnym; Pacyfista zamienia szansę na Dziobnięcie z kafelków na moc umiejętności, więc kafelki nie są martwe.
- **Systemy:** +10% wszystkich statystyk za 6 znaczników jednego żywiołu (kafelki + umiejętności, bez postaci z `noSets`); trasy wyraźniejsze (Chłodnia +5 Ziaren, Kotłownia +60 Szczęścia, Magazyn 2 darmowe rerolle, Kanały +30 leczenia, Sortownia 40% taniej); Klątwy złagodzone i z realnym upside (Ciasne Gniazdo: 2 sloty, ale +20% mocy umiejętności; Kruche Kości −15% Życia; Podatek −1 Ziarno; Przegrzany Piec +10/+10; wyższe premie punktowe).
- **Interfejs:** w siatce wyboru postaci Pana Jajeczka podpisano „Jajko” zamiast „PAN” (`ui/home.js`, `SHORT_NAMES` i skróty z własnymi nazwami).
- **Balans (bot `smart`, pełny, 400 partii na komórkę, błąd ±2 pp, pomiar 2026-11-26 lokalnie):** średnia 12 postaci p3/p4/p5 = 36,9% / 26,5% / 9,2% (Patch 1.1: 34,2 / 20,0 / 6,4%). Rozrzut na P5: 6,0–13,5% (przed 0,8–12,0%). **Decyzja właściciela (2026-11-26):** P4 zostaje na poziomie 26,5% bez dalszych korekt — kontry u Gruszki/Pipsztala pozostają wyłączone. P4 wyszedł o ~6,5 pp łatwiejszy niż w Patchu 1.1 przez zniesienie tych kontr (diagnostyka: przywrócenie ich na P4 obniżyło wygrane o 1,5–4,7 pp) oraz wzmocnienia tras. Pełnej analizy EV (`dev/analiza-ev.mjs`) nie uruchomiono.
- **Testy:** serwer `bulgot` 156 zielonych; e2e `start`, `postacie`, `ukryte`, `panel`, `układ`, `walka`, `efekty`, `smoke` zielone; `node dev/check-sync.mjs` zielony. Zmiany lokalne, bez pusha.

## 37. Patch 1.3 „Żywioły” (2026-12-06, `RUN_V` 25)
Zakres wybrany przez właściciela w 20 pytaniach (pamięć projektu `patch-1-3-zywioly`). Wcześniej domknięty i wypchnięty Patch 1.2 (sekcja 36).

**Żywioły (11):** 7 starych znaczników (Ogień, Lód, Salmonella, Krew, Jajo, Ziarno, Korpo) i 4 nowe: **Prąd, Para, Wiatr, Błoto**. Każdy żywioł ma (w `ELEMENTS`): kolor, własny status (`st`), próg 3 znaczników (`t3`: 10% szansy nałożenia statusu przy ataku, dla Krwi: mocne dziobnięcia krwawią) i próg 6 (`t6`: Mistrzostwo żywiołu) plus dotychczasowe +10% wszystkich statystyk za 6 znaczników. Znaczniki = kafelki z `tags` (każda sztuka) + umiejętności (każda raz). Postacie z `noSets` nie dostają progów.

**Nowe statusy (`STATUS`, `sim.js`):** Porażenie (`shock`, Prąd: obrażenia co sekundę, iskra przeskakuje na kolejnego wroga za połowę), Zmoczenie (`wet`, Para: wróg zadaje 5% mniej na stos), Zawianie (`draft`, Wiatr: 6% szansy na pudło wroga na stos), Oblepienie (`mud`, Błoto: −3 Pancerza i −3% szybkości na stos), Faszerowanie (`stuff`, Jajo: przy śmierci wybuch za 25% Ataku na stos we wszystkich), Obsypanie (`seed`, Ziarno: +4% obrażeń bohatera na stos), Upomnienie (`repr`, Korpo: przy 3 stosach Nagana, ogłuszenie 1,5 s).

**Reakcje (`REACTIONS`, 3 stare + 11 nowych):** Przewodzenie (Zmoczenie + Porażenie), Parowanie (Zmoczenie + Oparzenie), Oblodzenie (Zmoczenie + Mróz), Nadprzewodnictwo (Porażenie + Mróz), Podsycenie (Zawianie + Oparzenie), Rozsiewanie (Zawianie + Salmonella), Gliniany Garnek (Oblepienie + Oparzenie), Bagno (Oblepienie + Zmoczenie), Jajko Sadzone (Faszerowanie + Oparzenie), Kiełkowanie (Obsypanie + Zmoczenie), Zwolnienie Lekarskie (Upomnienie + Salmonella). Teksty i liczby w `data.js`.

**Zestawy (4 nowe):** Elektryczne, Parowe, Wentylacyjne, Błotne (progi 2/3/4/6 i Nadwyżka jak stare). Część nowych przedmiotów zasila stare zestawy. **SET_LINKS:** 8 synergii (Burza, Kable w Open Space, Szron na Szybie, Kiełkownik, Miech Kowalski, Kichanie, Pole Uprawne, Wojna Okopowa) i 3 konflikty z mediatorami (Uziemienie: Prąd–Błoto / Gumowe Kalosze; Zgaszony Piec: Para–Ogień / Samowar Babci; Jajka na Wietrze: Wiatr–Jajo / Koszyk Wiklinowy).

**100 kart:** 20 umiejętności (po 3 Prąd, Para, Wiatr, Błoto; 2 Ziarno, 2 Salmonella, 2 Jajo, 2 bez żywiołu; 5 obszarowych), 16 statystyk (4 rodziny żywiołów × 4 poziomy, poziom 4 tylko z bossa), 54 przedmioty (w tym 5 legend z Wylęgarni i 2 legendy w ofertach), 10 ryzyk. Rzadkość ok. 25/45/20/10%. 20 kart odblokowuje się osiągnięciami (głównie „wywołaj reakcję X”, „zbierz 6 znaczników żywiołu”).

**Oferty:** kafelek, który dzieli znacznik z żywiołami gracza, ma wagę ×1,5 przy losowaniu w obrębie rzadkości i typu (`makeOffer`).

**Kontry bossów (od palnika 4):** nowe style `shock`, `wet`, `draft`, `mud` w `buildProfile` i 4 kontry (`COUNTERS`): Wyłącznik Różnicowy, Suszarnia, Szczelne Okna, Myjka Ciśnieniowa. Zwykli wrogowie bez zmian.
- **Liczby po strojeniu (bot `smart`):** Porażenie 11% Ataku na stos co sekundę (do 8 stosów, 5 s), Zmoczenie −8% obrażeń wroga na stos (do 5), Zawianie 6% pudła na stos (do 5), Oblepienie −3 Pancerza i −3% szybkości na stos (do 6), Faszerowanie 25% Ataku na stos przy śmierci (do 6), Obsypanie +4% obrażeń na stos (do 5), Upomnienie: Nagana przy 3 stosach (1,5 s). Proste przedmioty żywiołów dają 25% szansy na status (jak Chochla i Kostka Lodu), podwójne 15–22%. Zestawy Elektryczne i Parowe na progu 3 dają 50% szansy (jak Rosołowe 3 = 100% Oparzenia), Wentylacyjne i Błotne 30%. Rodziny statystyk żywiołów: 10 / 18 / 30 / 48% szansy; w ofertach mają wagę ×0,5, dopóki gracz nie ma ich żywiołu.
- **Pacyfista:** nie atakuje, więc jego szanse „przy ataku” (Oparzenie, Mróz, Salmonella i nowe statusy) działają przy trafieniach umiejętności.
- **Ekonomia:** zwykłe piętro daje 5 Ziaren zamiast 4 (`RULES.coinsRound`). Powód: pula wzrosła ze 160 do 260 kart i stare mocne karty rzadziej wpadają do ofert; dodatkowe Ziarno na dokup oddaje graczowi wybór. Pomiar: +4,5 pp na palniku 3, +1 pp na palniku 5.
- **Bot balansu:** `dev/lib-power.mjs` wycenia nowe statusy (średnie stosy z szansy przy ataku i startu walki), `dev/sim-balance.mjs` używa 20 nowych umiejętności, `--arch shock|wet|draft|mud` i `--avoid id,…` (bot nie bierze tych kart, pomiar rozmycia ofert).
- **Balans (bot `smart`, pełny, 400 partii na komórkę, pomiar 2026-12-06):** średnia 12 postaci p3/p4/p5 = 31.3 / 26.2 / 11.1% (Patch 1.2: 36,9 / 26,5 / 9,2%). Szczegóły i wnioski: `.claude/context/balans-stan.md`.
- **Testy:** serwer `bulgot` 162 zielone (6 nowych testów „Patch 1.3:”); e2e `kafelki`, `walka`, `panel`, `księga`, `start`, `smoke` zielone; `node dev/check-sync.mjs` zielony.
