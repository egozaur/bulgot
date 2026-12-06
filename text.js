// Bulgot: teksty gry. Narrator to Kronikarz: epicka powaga, absurdalna treść.
// Wymiana oferty (dawniej „Reroll”). Inne pomysły: Wezwij Brygadzistę, Nowa Partia, Złóż Reklamację, Zawołaj Dostawcę.
export const REROLL = 'Przetasuj Taśmę', REROLL_BLOCKED = 'Taśma zablokowana';
export const TAGLINE = 'Awans albo rosół';

export const INTRO = [
  'Kurnik Pod Dębem żył spokojnie, aż do nocy, gdy Korporacja Rosołowa S.A. zabrała cały drób na Wielki Rosół.',
  'Pisklę Pyrtek wypadło z ciężarówki i zostało samo.',
  'Teraz musi wrócić do fabryki, przebić się przez dwadzieścia pięter i obalić Prezesa Rosołowskiego, zanim woda w garnku zacznie bulgotać.',
];

export const ZONE_NAMES = ['Kurnik i Podwórze', 'Magazyn Pasz i Chłodnia', 'Sortownia Jaj i Biuro Zarządu'];

// Linie Kronikarza przed wyborem kafelka (po jednej na rundę, wg strefy).
export const OFFER_LINES = [
  [
    'I oto Pyrtek wzniósł dziób ku niebu, a niebo odpowiedziało mu sufitem chłodni.',
    'Ziarno do ziarna, a będzie pazur. Tak mawiały dawne kury, zanim je zabrano.',
    'Podwórze milczało. Tylko z oddali dobiegał stuk wielkiej chochli.',
    'W kurniku pachniało sianem i niepokojem. Pyrtek wybrał jedno i poszedł dalej.',
    'Szczury pasły się na resztkach pasz. Nie wiedziały jeszcze, kto nadchodzi.',
    'U wrót fabryki wisiał napis: „Pracownik miesiąca. Miejsce wolne”.',
  ],
  [
    'Wśród regałów echo niosło odgłos kroków. Ktoś tu dawno nie widział światła dziennego.',
    'W chłodni brzmiał dźwięk, który mrozi krew. Dobrze, że kurczaki mają ją ciepłą.',
    'Pyrtek podrósł. Pióra mu zmężniały, a w spojrzeniu pojawiła się stal.',
    'Skrzynie z paszą piętrzyły się jak mury twierdzy. Za nimi czekała następna próba.',
    'Mówią, że w magazynie nie ma godzin, są tylko zmiany. Pyrtek miał własny grafik.',
    'Wózki widłowe krążyły po korytarzach niczym smoki na wiecznym dyżurze.',
  ],
  [
    'Pachniało już biurem: kawą, laminatem i końcem czyjejś nadziei.',
    'Tu nikt nie pytał o samopoczucie, tylko o wyniki kwartalne.',
    'Wyższe piętra błyszczały szkłem. Pyrtek widział w nim własne odbicie i było mu z nim do twarzy.',
    'Rambo Chicken nie szukał rozgłosu. Rozgłos sam go znajdował, najczęściej głośnym pianiem.',
    'Za tymi drzwiami czekał Zarząd. Pyrtek wziął oddech, a potem kolejny kafelek.',
    'Na ścianie wisiał cennik rosołu. Pyrtek przyjrzał mu się z odrazą.',
  ],
];

export const BOSS_INTRO = {
  brojler: { title: 'Brojler Zdzisław, Szef Zmiany', quote: 'Mówią, że nigdy nie spał. To nieprawda. Po prostu nikt nie widział go na urlopie.' },
  skubarka: { title: 'Skubarka 3000', quote: 'Skubie, bo kocha. A kocha każde pióro, które znajdzie.' },
  prezes: { title: 'Prezes Rosołowski', quote: 'Padnie Prezes, a z nim upadnie cały cennik. Ale najpierw będzie spotkanie.' },
};

export const WIN_LINES = [
  'Piętro zdobyte. Garnek bulgocze ciszej.',
  'Wróg padł. Pyrtek otrzepał pióra i zerknął w górę.',
  'Kolejny szczebel kariery, tym razem bez rekomendacji.',
  'Wygrana wywalczona dziobem, nie CV.',
  'Wyżej. Zawsze wyżej. Tak brzmi motto kurnika.',
];
export const BOSS_WIN_LINES = {
  brojler: 'Brojler Zdzisław padł. Stażyści rozeszli się do domów, po raz pierwszy o czasie.',
  skubarka: 'Skubarka 3000 zgasła z westchnieniem. Pióra opadały jak jesienne liście.',
  prezes: 'Padł Prezes, a z nim upadł cały cennik.',
};
export const LOSE_LINES = [
  'Wylądowałeś w garnku. Rosół wyszedł wyjątkowo aromatyczny.',
  'Kronikarz westchnął i zamknął księgę. Do następnego razu, bohaterze.',
  'Awans został odrzucony. Powód: zbyt dużo pierza w CV.',
  'Garnek zabulgotał z satysfakcją. Ale legenda o tobie jeszcze nie umarła.',
];
export const END_WIN = {
  title: 'AWANS!',
  lines: [
    'Prezes Rosołowski leży u stóp Rambo Chickena. Garnek stygnie, a Kurnik znów jest wolny.',
    'Kronikarz drżącą ręką zapisał: „I był to dzień, w którym kurczak został dyrektorem”.',
  ],
};
export const END_LOSE = { title: 'ROSÓŁ' };

// Ukryta postać (Zjarany Kurczak): jajko nie zdradza ani nazwy, ani warunku odblokowania.
export const SECRET_CHAR_TEXT = 'Z tego jajka coś się dymi. Ponoć wystarczy zebrać w jednym biegu naprawdę wiele… czegoś.';

// Faktura po wygranej walce (spada na ekran zamiast okna wyniku).
export const INVOICE = {
  company: 'Korporacja Rosołowa S.A.', nip: 'NIP 000-PIÓ-RKO',
  title: 'FAKTURA VAT', bossTitle: 'NOTA OBCIĄŻENIOWA',
  stamp: 'ZAPŁACONO', bossStamp: 'PREZES\nPODPISAŁ',
  footers: [
    'Do zapłaty: 0 zł. Dziękujemy za współpracę.',
    'Termin płatności: wczoraj. Odsetki: rosół.',
    'Reklamacji nie uwzględniamy. Rosołu też.',
    'Wystawiono bez podpisu, bo kurczak nie miał ręki.',
    'Prosimy o wpłatę Ziaren na konto garnka.',
    'Oryginał trafia do rosołu, kopia do kurnika.',
    'Zapłata nastąpiła dziobem. Dziękujemy.',
  ],
  bossFooters: [
    'Zarząd przyjmuje wyrazy współczucia i zażalenia na piśmie.',
    'Pozycja „boss” została skreślona z cennika.',
    'Premia kwartalna ponownie nie została wypłacona.',
  ],
};

export const MODE_INFO = {
  quick: { name: 'Szybki', rounds: 10, text: '10 pięter, dwóch bossów, ok. 10 minut. Szybka, zalewana wrzątkiem.' },
  full: { name: 'Pełny', rounds: 20, text: '20 pięter, trzech bossów, ok. 20 minut. Gotuje się długo, smakuje najlepiej.' },
};

// Regeneracja jest liczona w dziesiątych częściach Życia na sekundę (10 = 1 / s).
export const fmtRegen = v => String(Math.round(v) / 10).replace('.', ',');

export const STAT_LABELS = [
  ['maxHp', 'Życie'], ['atk', 'Atak'], ['aspd', 'Szybkość ataku', v => v + '%'], ['armor', 'Pancerz'],
  ['crit', 'Dziobnięcie', v => v + '%'], ['evade', 'Unik', v => v + '%'], ['regen', 'Regeneracja', v => fmtRegen(v) + ' / s'], ['luck', 'Szczęście'],
];
// Panel statystyk: 8 statystyk, zawsze widocznych; zapis wartości: liczba + jednostka w osobnej kolumnie. Szybkość ataku w uderzeniach na sekundę, Regeneracja w Życiu na sekundę. Obrażeń i Mocy Dziobnięcia nie ma: Atak jest jednym mnożnikiem mocy, a mocne dziobnięcie zawsze zadaje podwójny cios.
// Numer wydania gry (pokazywany na ekranie startowym). Patch 1.3: „Żywioły”.
export const PATCH = '1.3';
export const STAT_GROUPS = [
  ['Ofensywa', [['atk', 'Atak'], ['aspd', 'Szybkość ataku'], ['crit', 'Dziobnięcie']]],
  ['Obrona', [['maxHp', 'Życie'], ['armor', 'Pancerz'], ['evade', 'Unik'], ['regen', 'Regeneracja']]],
  ['Inne', [['luck', 'Szczęście']]],
];
// Szybkość ataku w uderzeniach na sekundę (100 = 1,0 / s).
export const fmtPerSec = v => { const x = Math.round(v) / 100; return (Math.round(x * 100) % 10 === 0 ? x.toFixed(1) : x.toFixed(2)).replace('.', ','); };
// Każdy typ statystyki ma własny znak: liczba (Atak, Życie, Pancerz, Szczęście), „/ s” (Szybkość, Regeneracja), „%” (Dziobnięcie, Unik).
export function statValue(k, S) {
  switch (k) {
    case 'aspd': return [fmtPerSec(S.aspd), '/ s'];
    case 'crit': return [String(S.critRaw != null ? S.critRaw : S.crit), '%'];   // surowa wartość: powyżej 100% nadwyżka zamienia się w siłę dziobnięcia
    case 'evade': return [String(S[k]), '%'];
    case 'regen': return [fmtRegen(S.regen), '/ s'];
    default: return [String(S[k]), ''];
  }
}
// Premia ponad bazę bohatera (kafelki, zestawy, postać, Odznaki), zapisana w jednostce statystyki; '' gdy brak.
export function statBonus(k, S, base) {
  const key = k === 'maxHp' ? 'hp' : k;
  if (!base || base[key] == null) return { txt: '', neg: false, d: 0 };
  const d = (k === 'crit' && S.critRaw != null ? S.critRaw : S[k]) - base[key];
  if (!d) return { txt: '', neg: false, d: 0 };
  const a = Math.abs(d), body = k === 'aspd' ? fmtPerSec(a) : k === 'regen' ? fmtRegen(a) : String(a);
  return { txt: (d > 0 ? '+' : '−') + body, neg: d < 0, d };
}

export const HELP = [
  ['Cel', 'Wejdź na szczyt fabryki rosołu: pokonaj wszystkie piętra i Prezesa Rosołowskiego. W trybie szybkim to 10 pięter, w pełnym 20.'],
  ['Jedna runda', 'Wybierasz jeden z czterech kafelków, potem następuje walka. Po wygranej dostajesz Ziarna i odzyskujesz część życia.'],
  ['Kafelki', 'Statystyki, umiejętności aktywne, przedmioty z synergią i ryzykowne wydarzenia. Przedmioty z jednego zestawu (Jajeczne, Zbożowe, Rambo, Rosołowe, Chłodnicze, Korporacyjne) dają bonusy od 2, 3 i 4 sztuk.'],
  ['Poziomy statystyk', 'Każda statystyka ma trzy poziomy zwykłe (plakietka I, II, III) i legendarny (★). Dwa takie same kafelki poziomu 1 lub 2 zlejesz za darmo w jeden wyższego poziomu (przycisk „Zlej kafelki”, klawisz U). Legendarne statystyki wypadają tylko z bossów: po bossie (poza Prezesem) z szansą 15% wybierasz 1 z 3.'],
  ['Efekty', 'Oparzenie i Salmonella zadają obrażenia co sekundę i kumulują się (Salmonella przechodzi na kolejnego wroga po śmierci nosiciela). Mróz spowalnia, a 5 stosów zamraża wroga. Krwawienie kumuluje się do 3 stosów. Ikonki ze stosami widać nad paskiem życia wroga.'],
  ['Mutacje', 'Druga kopia umiejętności daje poziom 2 (+30% mocy, krótszy cooldown). Trzecia kopia to Mutacja: wybierasz jedną z dwóch gałęzi, która na stałe zmienia działanie umiejętności.'],
  ['Wylęgarnia', 'Niektóre pary przedmiotów wykluwają legendarny przedmiot (znacznik „Wylęgarnia!” na karcie). Każde 3 kopie tej samej statystyki dają dodatkową premię (np. 3× Ziarno Mocy = Kolba Mocy). Odkryte przepisy są w Księdze Kurnika.'],
  ['Odznaki', 'Za pokonanie bossa albo elitarnego wroga wybierasz Odznakę Pracowniczą: stały bonus do końca runu. Elity mają cechy (np. Wampiryczny, Wybuchowy), które widać w podglądzie piętra (od Garnka 1 dopiero w walce).'],
  ['Piętra', 'Zwykłe piętra mają szablony: Czempion (jeden wróg z +80% Życia), Rój (trzech osłabionych), Zwiad (wróg z następnej strefy) i Para (dwa gatunki, które się wspierają). Na Garnku 0 podgląd pokazuje wrogów i szablon. Od Garnka 1 szyba jest zaparowana: dowiesz się dopiero w walce. Bossów zapowiada pasek pięter.'],
  ['Żywioły', 'Jedenaście żywiołów: Ogień, Lód, Salmonella, Krew, Jajo, Ziarno, Korpo oraz nowe Prąd, Para, Wiatr i Błoto. Każdy ma własny status (np. Porażenie, Zmoczenie, Zawianie, Oblepienie). Znaczniki żywiołu dają przedmioty (każda sztuka) i umiejętności (każda raz): 3 znaczniki to szansa na status przy ataku, 6 to Mistrzostwo i +10% wszystkich statystyk. Oferty częściej pokazują kafelki twoich żywiołów. Szczegóły w Księdze, zakładka Reakcje.'],
  ['Reakcje', 'Dwa różne efekty na jednym wrogu łączą się w reakcję. Oparzenie + Mróz = Szok Termiczny (wybuch zależny od stosów), Salmonella + Krwawienie = Gorączka (efekty bolą mocniej, a śmierć zaraża resztę), Mróz + Krwawienie = Kruchość (następne trafienie jest krytyczne). Odkryte reakcje trafiają do Księgi Kurnika.'],
  ['Seria (Okno Gdakania)', 'Umiejętność użyta do 1,5 s po poprzedniej trafia mocniej: druga w serii +20%, trzecia +50%. Trzy różne umiejętności w jednej serii to Pełna Kurza Seria: wszyscy wrogowie wpadają w Popłoch (ogłuszenie na 1 s). Czasem warto przytrzymać umiejętność i odpalić wszystko naraz.'],
  ['Lombard Lisa', 'Przed wyborem kafelka możesz zastawić u Lisa jeden kafelek z budowy (nie umiejętność) i od razu dostać jego pełną cenę w Ziarnach. Wykupisz go tylko na następnym piętrze, za 150% ceny. Jeśli nie wykupisz, Lis zatrzymuje kafelek, a wszystkie Lisy Windykatory w tym runie są o 25% silniejsze.'],
  ['Odsetki w Spiżarni', 'Po każdej wygranej walce dostajesz +1 Ziarno za każde 10 niewydanych Ziaren, najwyżej +3 (Kaczor Hazardzista +5). Oszczędzanie też jest strategią.'],
  ['Okólniki Zarządu', 'Na starcie runu Zarząd losuje jeden okólnik, który zmienia zasady (np. Audyt Wydatków: darmowe rerolle, droższe dokupowanie). Obowiązuje do końca runu. Widać go nad ofertą i na górnym pasku.'],
  ['Wadliwa Partia', 'Czasem kafelek w ofercie ma pieczątkę „Wada fabryczna”. Jego efekty są o 50% mocniejsze, ale ma ukrytą wadę, która ujawnia się i zaczyna działać po następnej walce. Wylęgarnia usuwa wadę, gdy kafelek jest składnikiem przepisu.'],
  ['Kafelki rosnące', 'Pierze Weterana, Trofeum z Piór i Skarbonka Pisklęcia zaczynają słabo i rosną z każdą walką, gdy spełnisz ich warunek. Stan licznika widać na kafelku w panelu po prawej.'],
  ['Awans Wroga (Nemezis)', 'Zwykły wróg, który zakończy twój run, awansuje: dostaje tytuł, cechę elity i kradnie jeden twój kafelek. W następnym runie czeka na piętrze w swojej strefie (znak czaszki z wykrzyknikiem). Pokonany oddaje kafelek i daje Odznakę Sprawiedliwość Kurnika. Jeśli znowu wygra, awansuje wyżej.'],
  ['Klawiatura','Strzałki przesuwają zaznaczenie między kartami i przyciskami (także w oknach), Enter zatwierdza. Skróty: 1–4 wybór, Shift+1–4 dokup, R reroll, O odpoczynek, w walce 1/2/3 umiejętności, P pauza, F szybkość.'],
  ['Reroll', 'Nie podoba Ci się oferta? Za Ziarna możesz ją przelosować. Pierwszy kosztuje 2, każdy kolejny w tej rundzie o 1 więcej.'],
  ['Odpoczynek', 'Za 4 Ziarna leczysz 20% życia, raz na rundę, przed walką (przycisk pod ofertą i na ekranie przed walką). Dobry sposób, żeby nie wchodzić na kolejne piętro poobijanym.'],
  ['Dokupowanie', 'Jeden kafelek z oferty bierzesz za darmo, a pozostałe możesz dokupić za Ziarna: zwykły 6, rzadki 12, epicki 20, legendarny 30. Wydarzeń (Sklepik, Hazard, Skrzynka, Automat, Kontrakt, Kapliczka) nie da się kupić, tylko wybrać. Niewydane Ziarna dają punkty na koniec runu.'],
  ['Walka', 'Kurczak bije się sam. Ty decydujesz, kiedy użyć umiejętności: klawisze 1, 2, 3 albo kliknięcie. Dobrze wybrany moment (ogłuszenie, unik) wygrywa z bossami.'],
  ['Bossowie', 'Mają fazy i własne sztuczki. Ogłuszenie przerywa ich szarże i telegrafowane ciosy, Unik Skrzydłem pozwala je przeczekać.'],
  ['Garnek', 'Poziom palnika to poziom trudności. Wygrana na poziomie N odblokowuje poziom N+1 i podnosi mnożnik wyniku o 25%.'],
  ['Odblokowania', 'Nowe postacie i kafelki odblokowujesz osiągnięciami (lista w Księdze Kurnika). Nigdy nie dają stałej przewagi w sile, tylko nowe opcje.'],
  ['Zapis', 'Run zapisuje się na serwerze po każdym ruchu. Możesz zamknąć kartę i dokończyć z dowolnego komputera.'],
  ['Klątwy Prezesa', 'Przed runem (krok z palnikiem) możesz wybrać do trzech dobrowolnych utrudnień. Każda dodaje premię do końcowego wyniku.'],
  ['Trasy', 'Na początku drugiej i trzeciej strefy wybierasz jedną z dwóch dróg. Trasa zmienia wrogów i ekonomię do końca strefy.'],
  ['Dogrywka', 'Po pokonaniu Prezesa wygrana jest już twoja, ale możesz zostać w fabryce. Wrogowie rosną szybciej, co pięć pięter czeka super-boss, a osobny ranking liczy, jak głęboko dotarłeś.'],
  ['Arena Duchów i towarzysze', 'Kafelek Arena Duchów to walka z buildem innego gracza z końca jego runu (albo z twoim Odbiciem). Schronisko dla Piskląt daje towarzysza, który walczy obok i rośnie po bossach.'],
  ['Kurnik', 'Za każdy run dostajesz Pióra, które wydajesz na trwałe, niewielkie ulepszenia w Kurniku (menu główne). Kurnik odblokowuje się na 20. poziomie Stażu; wcześniej możesz tylko oglądać budynki, a Pióra się zbierają.'],
];

// Wybór deterministyczny (ta sama runda, ta sama linia).
// Awans Wroga.
export const NEMESIS_LINES = [
  'Pamiętasz go? On ciebie pamięta. Awansował na twoich piórach.',
  'Czas wyrównać rachunki. Z odsetkami.',
];
export const pickLine =(arr, n) => arr[Math.abs(n | 0) % arr.length];

// Karta bohatera w panelu bocznym: skrót tego, co robi postać (cecha + plusy i minusy), żeby nie trzeba było pamiętać opisów.
// perks: [ikona, znak, tekst]; ikona = klucz statystyki (maxHp, atk, aspd, crit, regen, luck…) albo emoji. `role` zastępuje „Stanowisko” z danych.
export const CHAR_PERKS = {
  sanepid: { title: 'Kontrola Salmonelli', perks: [['🦠', '+', '25% Salmonelli przy ataku, rozprzestrzenia się'], ['📋', '+', '5+ stosów: wróg +25% obrażeń, −20% szybkości'], ['🥚', '+', 'Start: Zgniłe Jajo'], ['atk', '-', '−20% Ataku'], ['maxHp', '-', '−10% Życia']] },
  wanda: { title: 'Złote Jaja', perks: [['🥚', '+', 'Start: Tykające Jajo, uderza we wszystkich'], ['📈', '+', 'Jaja rosną o 4% za piętro (maks. +60%)'], ['🪺', '+', 'Zestaw Jajeczny liczy się o 1 sztukę więcej'], ['atk', '-', '−15% Ataku']] },
  zwiazkowiec: { title: 'Strajk Włoski', perks: [['⏸️', '+', 'Wrogowie zaczynają ogłuszeni (1,8 s, także fale)'], ['🎯', '+', '+25% obrażeń w ogłuszone i zamrożone cele'], ['🗣️', '+', 'Start: Pianie Grozy'], ['atk', '-', '−20% Ataku'], ['maxHp', '-', '−12% Życia']] },
  pacyfista: { title: 'Bez Ataku', perks: [['☮️', '-', 'Zero zwykłych ataków'], ['⚡', '+', 'Umiejętności +30% mocy, −40% cooldownu'], ['🎯', '+', 'Dziobnięcie z kafelków → moc umiejętności'], ['🧪', '+', 'Oparzenie, Salmonella, Krwawienie +60%'], ['🐣', '+', 'Towarzysz od startu, +60% mocy'], ['regen', '+', 'Regeneracja +0,8 / s']] },
  pyrtek: { title: 'Bez fanaberii', perks: [['atk', '+', '+7% Ataku'], ['maxHp', '+', '+7% Życia']] },
  kwoka: { title: 'Czołg', perks: [['maxHp', '+', '+12% Życia'], ['🌾', '+', 'Start: Zagrzebanie w Sianie'], ['aspd', '-', '−25% szybkości ataku']] },
  kaczor: { title: 'Ryzyko i Odsetki', perks: [['🪙', '+', '+10 Ziaren, Odsetki do 5'], ['🔄', '+', '1 reroll gratis na piętro'], ['🎲', '+', 'Więcej kafelków ryzyka']] },
  indor: { title: 'Ciężkie ciosy', perks: [['atk', '+', '+55% Ataku'], ['crit', '+', '+10% szansy na dziobnięcie'], ['aspd', '-', '−30% szybkości ataku']] },
  zjarany: { title: 'Podpala wrogów', perks: [['🔥', '+', '30% Oparzenia przy ataku'], ['☁️', '+', 'Chmura Dymu co 4 s'], ['aspd', '-', '−35% szybkości ataku'], ['atk', '-', '−5% Ataku']] },
  barista: { title: 'Rozgrzewka', perks: [['aspd', '+', '+5% szybkości ataku za każdy cios (maks. +60%)'], ['⚡', '+', 'Start: Szał Dziobów'], ['maxHp', '-', '−20% Życia'], ['atk', '-', '−5% Ataku'], ['🧊', '-', 'Każda walka zaczyna się „na zimno”']] },
  ges: { title: 'Kapitał pracuje', perks: [['🪙', '+', '+2% Ataku za każde 5 Ziaren (maks. +25% przy 60)'], ['💰', '+', '+15 Ziaren, +1 po wygranej, Odsetki do 6'], ['atk', '-', '−10% Ataku'], ['⚖️', '-', 'Każde wydane Ziarno to utracona moc']] },
  lodziarz: { title: 'Mróz', perks: [['❄️', '+', '15% Mrozu przy ataku'], ['🧊', '+', 'Zmrożeni zadają −10%'], ['aspd', '-', '−25% szybkości ataku']] },
  pielegniarka: { title: 'Leczenie', perks: [['regen', '+', 'Regeneracja +0,8 / s'], ['💚', '+', 'Leczenie po rundzie +5 pkt proc.'], ['atk', '-', '−25% Ataku']] },
  rzeznik: { title: 'Krwawienie', perks: [['🩸', '+', 'Każdy atak: Krwawienie'], ['💚', '+', 'Zabicie krwawiącego wroga: +3% Życia'], ['🗡️', '+', 'Start: Darcie Pierza'], ['maxHp', '-', '−10% Życia'], ['atk', '-', '−5% Ataku']] },
  wrozka: { title: 'Lepsze oferty', perks: [['luck', '+', '+30 Szczęścia'], ['🔄', '+', '1 reroll gratis na piętro'], ['atk', '+', '+8% Ataku']] },
  stazysta: { title: 'Rośnie z piętrami', perks: [['📈', '+', '+5% statystyk za piętro (maks. +40%)'], ['atk', '-', '−22% Ataku na start'], ['maxHp', '-', '−22% Życia na start']] },
  mutant: { title: 'Mistrz umiejętności', perks: [['⏱️', '+', 'Cooldowny −25%'], ['🎲', '+', 'Start: losowa umiejętność'], ['maxHp', '-', '−15% Życia']] },
  gigachad: { title: 'Jedno Koło, Jedna Sztuczka', perks: [['⚡', '+', 'Umiejętność ×2,5 mocy, −30% cooldownu'], ['atk', '+', '+15% Ataku'], ['🎪', '-', 'Tylko 1 slot umiejętności'], ['aspd', '-', '−10% szybkości ataku'], ['maxHp', '-', '−10% Życia']] },
  jajeczko: { title: 'Szklana Kula', perks: [['evade', '+', '+75% uniku'], ['atk', '+', '+150% Ataku, +5% za każdy unik w walce'], ['aspd', '+', '+30% szybkości ataku'], ['🥚', '+', 'Start: Gniazdo Zapasowe (70% Życia)'], ['maxHp', '-', 'Tylko 3 punkty życia']] },
  krypto: { title: 'Rynek Decyduje', perks: [['📈', '+', 'Co piętro statystyki od −30% do +55%'], ['📉', '-', 'Kurs poznasz dopiero w walce']] },
  alkoholik: { title: 'Wieczny Poniedziałek', perks: [['crit', '+', '+30% szansy na dziobnięcie'], ['🍺', '+', '+120% Mocy Dziobnięcia'], ['aspd', '-', '−25% szybkości ataku'], ['maxHp', '-', '−15% Życia']] },
  wegan: { title: 'Bez Mięsa', perks: [['🥬', '-', 'Odpoczynek leczy o połowę mniej'], ['maxHp', '-', '−10% Życia']] },
  baba: { title: 'Drogi Targ', perks: [['🪙', '+', '+25 Ziaren na start'], ['🛒', '-', 'Kupuje o 30% drożej'], ['atk', '-', '−12% Ataku'], ['maxHp', '-', '−12% Życia']] },
  influencer: { title: 'Zasięgi', perks: [['crit', '+', '+35% szansy na dziobnięcie'], ['🤳', '+', '+100% Mocy Dziobnięcia'], ['maxHp', '-', '−25% Życia'], ['atk', '-', '−15% Ataku']] },
  skibidi: { title: 'Chaos', perks: [['🎲', '+', 'Start: 2 losowe umiejętności'], ['⏱️', '+', 'Cooldowny −10%'], ['maxHp', '-', '−25% Życia'], ['atk', '-', '−12% Ataku']] },
  emeryt: { title: 'Twardy Staruszek', perks: [['armor', '+', '+6 Pancerza, +3% Ataku za każde 2 Pancerza'], ['maxHp', '+', '+10% Życia, Regeneracja +1 / s'], ['aspd', '-', '−35% szybkości ataku']] },
  sigma: { title: 'Samotny Wilk', perks: [['atk', '+', '+3% Ataku'], ['maxHp', '+', '+3% Życia'], ['🐺', '-', 'Bonusy zestawów i powiązań nie działają']] },
  dinozaur: { role: 'Sekretny', title: 'Wykluwa się', perks: [['🥚', '+', 'Po 4 piętrach: Dinozaur (+30% Ataku i Życia)'], ['🛡️', '+', 'Do tego czasu bez żadnych kar']] },
};

import * as D from './shared/data.js?v=20261206b';

// Gruszka (dodatkowy boss, piętro 3): facet-mędrzec z dragon staffem. 3 akty: otwarcie, szał, puenta.
// Dominacja buildu gracza (z tagów kafelków/umiejętności) ustala kontrastowy staff i roast żywiołu.
const GSTAFF = { fire: 'frost', frost: 'fire', poison: 'antidote', bleed: 'bandage', mix: 'default' };
const GTAGS = ['ogien', 'lod', 'trucizna', 'krew'];
const GTAG_KEY = { ogien: 'fire', lod: 'frost', trucizna: 'poison', krew: 'bleed' };
function gHash(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
function gPick(arr, seed) { return arr[gHash(String(seed)) % arr.length]; }
function gCountTags(r) {
  const n = { ogien: 0, lod: 0, trucizna: 0, krew: 0 };
  for (const id of r.tiles || []) { const t = D.TILE_BY_ID[id]; if (t && t.tags) for (const tg of t.tags) if (n[tg] !== undefined) n[tg]++; }
  for (const s of r.skills || []) { const sk = D.SKILLS[s.id]; if (sk && sk.tags) for (const tg of sk.tags) if (n[tg] !== undefined) n[tg] += 2; }
  return n;
}
export function gruszkaBuild(r) {
  const n = gCountTags(r);
  let best = 'mix', bv = 0, tie = 0;
  for (const tg of GTAGS) { const v = n[tg]; if (v > bv) { best = GTAG_KEY[tg]; bv = v; tie = 1; } else if (v && v === bv) tie++; }
  if (!bv || tie > 1) return 'mix';
  return best;
}
export function gruszkaStaff(r) { return GSTAFF[gruszkaBuild(r)] || 'default'; }

const G_OPEN = {
  armor: [
    'Czytałem wczoraj o pancerzach i mam pytanie: ty to założyłeś dla beki, czy serio myślałeś, że to coś zatrzyma? Bo mój staff już się śmieje.',
    'Przejrzałem rano trzy poradniki o obronie i patrzę na ciebie z czystą fascynacją. Ten pancerz to jest manifest ignorancji.',
    'Wczoraj ogarniałem temat pancerzy i myślałem, że najgorsze już widziałem. Gratuluję, właśnie pobiłeś rekord.',
  ],
  hp: [
    'Wchodzisz z takim życiem? Czytałem dziś rano o regeneracji, to są podstawy. Ty wyglądasz, jakbyś przyszedł po szybką egzekucję. Spoko, jestem pomocnym gościem.',
    'Z tym HP to ja nie wiem, czy mam walczyć, czy wezwać karetkę. Przeczytałem wczoraj o pierwszej pomocy, więc mogę ci potrzymać staffa na pocieszenie.',
    'Masz tyle życia, że to jest bardziej dramat niż walka. Ale luz, przeczytałem artykuł o empatii, więc będę delikatny. Żart.',
  ],
  coins: [
    'Obejrzałem wczoraj jeden film o ekonomii i już wiem: siedzisz na Ziarnie jak jebany smok na skarbie, a grasz jak żul. Oburzające.',
    'Tyle Ziaren i zero sensu w tym buildzie. Czytałem wczoraj o inwestowaniu i jestem oburzony. Ty nie oszczędzasz, ty marnujesz potencjał.',
    'Kieszenie pełne, build pusty. Przejrzałem dwa wątki o ekonomii i muszę powiedzieć wprost: robisz to kurwa tragicznie.',
  ],
  skills: [
    'Ogarnąłem wczoraj trzy nowe techniki kręcenia staffem i mam więcej rozwoju niż twój cały pasek. Jest tak pusty, że mógłbym tam spokojnie robić rozgrzewkę.',
    'Ten pasek umiejętności to jakiś żart? Przeczytałem wczoraj o rozwoju osobistym i czuję się urażony samym patrzeniem na ciebie.',
    'Masz tyle umiejętności co entuzjazmu do nauki. Ja przynajmniej wczoraj coś ogarnąłem, a ty? Pusto i wstyd.',
  ],
  glass: [
    'Dużo ataku, zero obrony. Przejrzałem wczoraj poradnik, jak to się kończy. Spoiler: szybko, boleśnie i bez godności.',
    'Szklana armata, klasyka internetu. Czytałem o tym wczoraj i dalej nie rozumiem, jak dorośli ludzie świadomie to robią.',
    'Bijesz mocno, ale stoisz jak z kartonu. Ogarnąłem ten błąd wczoraj w pięć minut, a ty zrobiłeś z niego osobowość.',
  ],
  chaos: [
    'Patrzę na ten build i mam jedno pytanie: to był plan, czy po prostu klikałeś w co popadnie i liczyłeś na cud?',
    'Przeanalizowałem twój build przez trzy sekundy. To wystarczyło, żeby zobaczyć, że planu nie ma. W ogóle.',
    'Ten build wygląda, jakbyś składał go w ciemno. Ja bym chociaż przeczytał jeden wątek, ale ty najwyraźniej masz inne hobby.',
  ],
  atk: [
    'Ten atak to jest jakiś nieśmiały żart? Przeczytałem wczoraj o sile uderzenia i muszę ci powiedzieć, że to, co robisz, nie kwalifikuje się.',
    'Z taką siłą to ty mnie co najwyżej przewiejesz. Ja wczoraj machnąłem staffem mocniej przez przypadek.',
    'Atak masz taki, że muszę się upewnić, czy ty serio próbujesz. Przeczytałem o ofensywie, spróbuj ty też.',
  ],
  aspd: [
    'Poruszasz się tak wolno, że zdążyłem wczoraj przeczytać artykuł, zrobić notatki i dalej czekam na twój ruch.',
    'Ta szybkość to dramat. Ja kręcę staffem szybciej, niż ty podejmujesz decyzje. A to już, kurwa, niepokojące.',
    'Serio tak wolno? Przeczytałem wczoraj o optymalizacji tempa i boli mnie, że ty nie przeczytałeś nic.',
  ],
  evade: [
    'Zero uniku. Stoisz jakbyś czekał na autograf. Spoko, podpiszę ci się staffem po mordzie.',
    'Przeczytałem wczoraj o unikach i wygląda to fascynująco. Szkoda, że ty tego nie doświadczysz, bo stoisz jak słup.',
    'Nawet nie próbujesz się ruszać? Ja ogarnąłem podstawy footworku wczoraj w jeden wieczór. To nie jest czarna magia, debilu.',
  ],
  crit: [
    'Ten kryt to jest loteria dla ludzi bez planu. A ja, jak czytałem wczoraj, wolę pewne rzeczy. Na przykład pewną wygraną.',
    'Szansa na kryta masz taką, że ja mam większe szanse zrozumieć twój build. A uwierz, próbowałem.',
    'Krytycznie to wygląda tylko twoje planowanie. Przeczytałem wczoraj o procentach i twoje mnie nie przekonują.',
  ],
};
const G_CONTRA = {
  fire: [
    'Przyszedłeś z ogniem? Przeczytałem wczoraj o termodynamice, zerknąłem na twój build i wziąłem lód. To się nazywa przygotowanie, ty przewidywalny fishu.',
    'Ogień? Słodkie. Ja po jednym artykule o chłodzeniu przemysłowym przyszedłem z lodem. Myślenie wyprzedzające, spróbuj kiedyś.',
    'Zerknąłem na te twoje podpalenia i od razu dobrałem zimny staff. Przeczytałem wczoraj, że ogień gaśnie. Ty zaraz też.',
  ],
  frost: [
    'Mróz? Serio? Przeglądnąłem dwa wątki, dobrałem ogień i już wiem, jak cię rozmrozić. Oburzająco proste.',
    'Budujesz na mrozie, a ja czytałem wczoraj o cieple. Zgadnij, kto tu przyszedł z płomiennym kijem? Oczywiście, że ja.',
    'Lód to twój cały plan? Ja po pięciu minutach w internecie mam kontrę i uśmiech. Ty masz problem.',
  ],
  poison: [
    'Salmonella? Ja po jednym artykule z rana jestem praktycznie lekarzem. Dobrałem kontrę, zanim zdążyłeś kichnąć.',
    'Trucizny? Słodziutko. Przeczytałem wczoraj o odtrutkach i przyszedłem tu czysty jak sumienie. Czego ty nie rozumiesz.',
    'Chcesz mnie truć? Ja po jednym scrollu medycznym już wiem, czym to zneutralizować. Poziom przygotowania: ja. Poziom: ty.',
  ],
  bleed: [
    'Budujesz na krwawieniu? Poczytałem o pierwszej pomocy i przyszedłem przygotowany. Ty przyszedłeś jak amator.',
    'Krwawienie to twój plan? Przeczytałem wczoraj o opatrunkach i mam to ogarnięte. Następny pomysł poproszę.',
    'Chcesz ciąć? Spoko, ja ogarnąłem temat tamowania w jeden wieczór. Twój cały build właśnie stracił sens.',
  ],
  mix: [
    'Przejrzałem twój build i szczerze? Nawet nie musiałem dobierać kontry. Wziąłem klasyk, bo i tak wystarczy.',
    'Patrzę na ten miszmasz i nie wiem, co ty chciałeś osiągnąć. Ja wziąłem standardowy staff, bo na chaos nie potrzeba doktoratu.',
    'Twój build jest tak niespójny, że przeczytałem o wszystkim po trochu i dalej jestem lepiej przygotowany od ciebie.',
  ],
};
const G_RAGE = [
  'Przeczytałem o drugiej fazie walki. To jest ta część, gdzie ja kręcę szybciej, a ty żałujesz swoich decyzji życiowych.',
  'Widzisz, jak teraz kręci się staff? To jest tempo człowieka, który już wszystko zrozumiał. Ty dalej nic.',
  'Dobra, przełączyłem tryb. Wczoraj czytałem o eskalacji i stwierdziłem, że pasuje idealnie do tej chwili.',
];
const G_WIN = ['Tym razem nafarciłaś.....'];
const G_LOSE = [
  'I to by było na tyle. Może przed następnym podejściem przeczytaj cokolwiek o budowaniu postaci, bo to było naprawdę żenujące.',
  'Koniec wykładu. Przyszedłeś, nie przeczytałeś, przegrałeś. Klasyczny schemat.',
  'Set skończony. Ja wyszedłem poobijany, ale mądrzejszy. Ty po prostu wyszedłeś poobijany.',
];

export function gruszkaLine(r, act, seedExtra = '') {
  const S = r.hero || {}, f1 = n => (n / 100).toFixed(2).replace('.', ','), sk = (r.skills || []).length, tiles = (r.tiles || []).length;
  const seed = `${r.seed}|${r.round}|${act}|${seedExtra}|${r.hp}|${r.coins}|${sk}|${tiles}`;
  if (act === 'rage') return gPick(G_RAGE, seed);
  if (act === 'win') return G_WIN[0];
  if (act === 'lose') return gPick(G_LOSE, seed);
  // act === 'open': roast najsłabszej strony + szansa na kontrę żywiołową
  const dom = gruszkaBuild(r);
  const L = []; // [wstyd, pool]
  L.push([S.armor <= 1 ? 90 : S.armor <= 4 ? 55 : 0, G_OPEN.armor]);
  L.push([S.evade <= 0 ? 70 : S.evade < 8 ? 45 : 0, G_OPEN.evade]);
  L.push([S.crit < 8 ? 60 : S.crit < 15 ? 35 : 0, G_OPEN.crit]);
  L.push([S.aspd < 85 ? 72 : S.aspd < 100 ? 40 : 0, G_OPEN.aspd]);
  L.push([S.maxHp < 85 ? 62 : 0, G_OPEN.hp]);
  L.push([S.atk < 12 ? 60 : 0, G_OPEN.atk]);
  L.push([(r.coins | 0) >= 14 ? 68 : 0, G_OPEN.coins]);
  L.push([sk <= 1 ? 74 : sk === 2 ? 45 : 0, G_OPEN.skills]);
  L.push([tiles <= 5 ? 58 : 0, G_OPEN.chaos]);
  L.push([(r.hp * 100 < (S.maxHp || 1) * 55) ? 75 : 0, G_OPEN.hp]);
  L.push([S.atk >= 20 && S.armor <= 4 ? 66 : 0, G_OPEN.glass]);
  L.push([dom !== 'mix' ? 64 : 0, G_CONTRA[dom] || G_CONTRA.mix]);
  L.push([18, G_OPEN.chaos]);
  L.sort((a, b) => b[0] - a[0]);
  const top = L.filter(x => x[0] > 0).slice(0, 3);
  const pool = gPick(top.length ? top : [[10, G_OPEN.chaos]], seed + '|pool')[1];
  return gPick(pool, seed + '|line');
}
export function gruszkaTaunt(r) { return gruszkaLine(r, 'open'); }

// ---------- Pojedynek dla 2 osób ----------
export const DUEL_NO_AGREE_BURNER = 'Nie zgodziliście się co do palnika, więc będzie najgorętszy: palnik 5.';
export const DUEL_NO_AGREE_CHAR = 'Nie mogliście się zdecydować… więc została tylko padlina.';
export const DUEL_PROMISE_BIG = 'Kurczak obiecał podwyżki… po nowym roku.';
export const DUEL_PROMISE_SMALL = '(Nagrody za wygranie zostaną wypłacone w Ziarnach na podsumowaniu rocznym firmy.)';
