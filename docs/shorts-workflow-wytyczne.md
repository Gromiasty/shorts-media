# Wytyczne workflow: YouTube Shorts (styl cartoon, three.js), wersja 9.0 (11.12.2026)

Jedno źródło prawdy. Wyniki i wnioski z opublikowanych filmów: `shorts-wyniki.md`. Lista tematów (wybrane/zrobione, żeby się nie powtarzały): `shorts-tematy.md`. Narzędzia i źródła stylu cartoon: `shorts/20/src/` (repo: `habakkuk/src/`). Wcześniejsza wersja voxel/blueprint: `shorts-workflow-wytyczne-voxel-v8.6.md`.

**Styl domyślny od 11.12.2026 (decyzja Marka): cartoon jak #20 Habakkuk** (płaskie malowane postacie 2D w świecie 3D z konturami, kolor, mgła, bloom, rozmycie głębi). #20 miał lepszą retencję na YouTube niż poprzednie odcinki voxel (obserwacja Marka, liczby po 48 h w `shorts-wyniki.md`). Zasady tekstu, lektora, persony, checklisty i bramek bez zmian; zmieniły się sekcje wizualne 2a–3 oraz pkt 13/14 renderu.

**Cel:** seria „jak to działa” (jak i dlaczego działały rzeczy dawnych cywilizacji: maszyny, wynalazki, budynki, broń, materiały), **45–60 s, ok. 125–170 słów, tempo 160–180 słów/min**, narracja EN. Film ma wywołać jedną konkretną emocję, zostawić zagadkę do drugiej połowy i dać się zaśmiać. Wydłużamy wyłącznie krokami z nagrodą, nigdy wypełniaczem.
**Format:** tylko pionowy Short 9:16 (1080×1920). Wersji 16:9 nie robimy (decyzja Marka 18.11.2026).
**Kolejność:** najpierw emocja, zagadka i tekst, potem lektor, ujęcia, na końcu napisy.
**Render dopiero po akceptacji (decyzja Marka 23.11.2026):** pełny render filmu startuje wyłącznie po tym, jak Mark zatwierdzi wersję w podglądzie (ujęcia + miks). Wcześniej tylko podgląd-artefakt i klatki kontrolne, nigdy render „na zapas” w tle.
**Zasada pomiaru:** po każdym filmie wpis liczb w `shorts-wyniki.md`; recepturę zmieniamy po serii (mediana 8–10 filmów), nie po jednym filmie.
**Kamera:** cały film składa się z płynnych ruchów kamery, ok. 1,5× dalej niż w pierwszych próbach (sekcja 2b).
**Otwarcie (decyzja Marka 24.11.2026):** każdy film zaczyna się absurdalnym hookiem w obrazie „oczekiwanie → rzeczywistość” (sekcja 0).
**Kontrola kadru (decyzje Marka 25.11 i 10.12.2026):** żadna grająca postać tyłem do kamery, żadnych przenikań; przed każdym podglądem bramka sceny `eng/qa/qa_scene.mjs` = PASS (sekcja 2c).
**Podgląd przed renderem (decyzja Marka 10.12.2026):** szybki szkic 540×960 z dźwiękiem i mikserem, dopiero po akceptacji pełny render (sekcja 3, pkt 4).
**Render w chmurze (od #18):** 4 procesy, ok. 15 min na 57 s; Mark nie ma lokalnego folderu renderu (sekcja 3, pkt 5).

## 0. Emocja, zagadka, humor
- **Emocja docelowa wybrana przed tekstem:** LOL, WOW, WTF albo OMG. Każde zdanie do niej prowadzi, inne wycinamy. Plik tekstu zaczyna się od „EMOCJA: …”.
- **Zagadka z luką:** film otwiera pytanie lub paradoks, odpowiedź pada dopiero w drugiej połowie. Plik tekstu: „ZAGADKA: …” (jedno zdanie) i „ODPOWIEDŹ OD: x s”.
- **Absurdalny hook w obrazie (decyzja Marka 24.11.2026, obowiązkowy w każdym filmie):** pierwsze 3–4 s to dwa takty „oczekiwanie → rzeczywistość”.
  1. **Oczekiwanie (ok. 1–2 s):** przesadzony, nieracjonalny skutek tematu, pokazany w ruchu (#07: kusza tnie serią jak Minigun; #08: strzała z małego łuku leci w kosmos i trafia w pikselowy Księżyc, który robi minę „ow”).
  2. **Rzeczywistość (ok. 2–3 s):** ostre cięcie (w szczycie whipa, sekcja 2b) na prawdziwy, spokojny obraz tego samego tematu; prawdziwy fakt kontra absurd. Rzeczywistość nie musi być rozczarowaniem, może być zaskakująco imponująca (#08).
  - **Plik tekstu:** czwarta linia „HOOK-GAG: …” (opis dwóch taktów, ofiara, dźwięk) zaraz po „ODPOWIEDŹ OD”.
  - **Zasady:** gag działa bez słów i bez angielskiego (test: czy po 1 s bez dźwięku widać, że to absurd?); przesada jest oczywista, nie twierdzenie o faktach; w gagu nie padają liczby ani fakty, liczby dopiero w tekście; ofiara to przedmiot, manekin, Księżyc, instytucja albo plan, nigdy ludzie ani zwierzęta; bez gore; dźwięki kreskówkowe („boing”, „tok”, „whoosh”), nigdy realistyczne dźwięki broni (bezpieczniej dla reklam). Test czarnego humoru z tej sekcji obowiązuje.
  - **Rola w trzech warstwach hooka (sekcja 4):** hook w obrazie jest zawartością klatki 1 i pierwszych 3–4 s; zdanie 1 lektora (≤ 6 słów) i hook tekstowy zostają bez zmian i nie opisują gagu. Klatka 1 = absurdalny skutek już w ruchu (działa też jako miniatura).
  - **Do limitu humoru:** liczy się jako pierwszy żart (przed 10 s) i jako jeden z 2–3 momentów humoru na film.
  - **Różnorodność:** każdy film ma inny absurd (inny motyw i inna ofiara); powtarzanie tego samego gagu w odcinkach (Minigun, Księżyc) to ryzyko szablonu (sekcja 8). Lista użytych absurdów: `shorts-tematy.md`, kolumna „Hook-gag”.
  - **Realizacja:** ujęcie 1 trwa ok. 1,4–2 s (kamera podąża za skutkiem, whip lub follow z rozmyciem ruchu), ujęcie 2 ok. 2–3 s. Nie wolno wydłużać gagu kosztem zdania 1 lektora.
- **Humor obowiązkowy:** 2–3 momenty na film, pierwszy żart przed 10 s (domyślnie hook-gag), puenta na końcu, min. jeden gag wizualny. W WOW/OMG humor głównie w obrazie (mimika, absurdalny detal) i nie rozbija kulminacji.
- **Każdy żart działa w samym obrazie** (bez dźwięku i bez angielskiego), bo pula startowa to w dużej części widzowie spoza krajów anglojęzycznych.
- Humor z prawdziwych faktów, nic zmyślonego (wyjątek: hook-gag jako oczywista przesada). Żartujemy z absurdu sytuacji i instytucji, nigdy z ofiar. Kontrast: lektor opowiada absurd z pełnym przekonaniem, obraz dokłada absurd.
- **Jedna komediowa pauza na film** (0,3–0,5 s ciszy + świerszcze) przy najmocniejszej puencie; pozostałe przerwy ≤ 0,25 s.
- **Czarny humor „w górę, nie w ofiary”:** ofiarą może być instytucja, plan, wynalazek, generał, biurokracja. Dozwolone: deadpan (suchy fakt + pauza), wisielczy humor samych żołnierzy z prawdziwym cytatem i źródłem. **Nigdy puentą:** konkretni zabici, cywile, jeńcy, zbrodnie wojenne, Holokaust, ludobójstwo, bomba atomowa. Śmierć zwierząt: bez gore i bez kpiny, żart celuje w planistów, zwierzę w obrazie jest bezpieczne.
- Test każdej czarnej linii: (1) ofiara = instytucja lub plan, (2) fakt prawdziwy i ze źródłem, (3) przejdzie zasady reklamowe YouTube. Inaczej przepisujemy. Po publikacji sprawdzamy ikonkę monetyzacji w Studio (żółty dolar = ograniczone reklamy).

## 1. Scenariusz i lektor
- Fakty ze źródeł (5–8 faktów, lista źródeł); rzeczy niepewne łagodzimy („they say”).
- Krótkie zdania pod mowę. Imiona, stopnie, daty i tło idą na etykiety w obrazie, nie do lektora.
- **Hook = zdanie 1, maks. 6 słów:** w serii „jak to działa” to **efekt (maszyny, budynku, materiału) podany jako zagadka**, nie jej nazwa („This box of rocks broke walls.”). W formacie „you” (kąt wewnątrz serii) druga osoba z konfliktem („You're attacking this castle.”). Odpowiedź („grawitacja”, „proca”) dopiero w drugiej połowie.
- **Zdania 2–4 bez ekspozycji:** akcja, zwrot albo pierwszy żart.
- **Koniec = puenta-pętla** (urywa się i wchodzi w zdanie 1). Pytanie do widza tylko w przypiętym komentarzu i opisie, nie w lektorze.
- **Persona narratora:** Puck to stała postać, suchy, lekko sarkastyczny komentator, który ma zdanie o maszynach i ich twórcach („Medieval engineers. Masters of overkill.”). W każdym odcinku 1–2 powracające formuły (np. „Here's the trick:” przed mechanizmem, stały werdykt-puenta). Formuły piszemy w skrypcie, nie w prompcie stylu. Persona żartuje „w górę”. Chroni też przed zarzutem szablonowej treści.
- **Głos: Google Gemini TTS, „Puck”.** Model `gemini-2.5-flash-preview-tts`, `POST https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent`, nagłówek `x-goog-api-key`, `generationConfig`: `responseModalities:["AUDIO"]`, `speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName:"Puck"`. Cały tekst w jednym wywołaniu.
- **Prompt stylu** (pierwsze zdanie tekstu): „Read this like an excited young guy telling his friends the craziest true story ever: fast, punchy, high energy, grinning.” W WOW/OMG można dopisać „tense and urgent in the climax”. Skrypt pod nim bez zmian.
- **Wynik to surowe PCM** (`audio/L16`, 24 kHz, mono, base64 w `candidates[0].content.parts[0].inlineData.data`) → `ffmpeg -f s16le -ar 24000 -ac 1 -i lektor.pcm lektor.wav`.
- **Limity darmowego klucza:** każdy model TTS osobno 3 zapytania/min, 10 dziennie, 10 tys. tokenów wejścia/min. Zapas z tym samym głosem: `gemini-3.1-flash-tts-preview`, `gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts` (brzmienie sprawdzamy przed użyciem). Limit 0: `gemini-2.5-pro-preview-tts`, Lyria, modele obrazów.
- **Tempo 160–180 słów/min.** Puck z promptem stylu ≈ 165–180. Mierzymy każde nagranie (słowa ÷ długość). Kolejność korekt: (1) prompt stylu, w razie wątpliwości 2 wersje i wybór bliższej 170; (2) `ffmpeg atempo` 0,9–1,15; (3) cisza między zdaniami ≤ 0,25 s. Wszystko **przed** timestampami i ujęciami. **Gotowego lektora nie zmieniamy pod ujęcia.**
- Obce imiona fonetycznie w tekście dla TTS („Voytek”), poprawnie w napisach. Bez głosów podszywających się pod prawdziwe osoby.
- **Timestampy słów: faster-whisper `small.en`** (od #19; HuggingFace dostępny, audio podawane jako tablica numpy, skrypt `claude/19/tools/whisper_ts.py`), mapowane 1:1 na skrypt. Fish Audio (api.fish.audio) jest blokowane przez proxy; ASR Gemini dryfuje, nie używać.
- Klucze w `.env` Projektu (`GEMINI_API_KEY`, `FISH_AUDIO_API_KEY`, `ELEVENLABS_API_KEY`, `BUFFER_API_KEY_FB`). Domeny `generativelanguage.googleapis.com`, `api.fish.audio`, `api.elevenlabs.io` dozwolone w Settings → Capabilities.
- **Przestawienie zdań w gotowym filmie bez nowego TTS:** tniemy lektora i stemy SFX w ciszy między zdaniami (RMS < −70 dB, fade 8 ms), muzyka ciągła, timestampy i ujęcia przesuwamy razem.
- **Muzyka i SFX:** ElevenLabs `/v1/sound-generation` (`prompt_influence` 0,5; pętle muzyczne 22 s z crossfade). Biblioteka: folder `sfx/` w repo `Gromiasty/shorts-media` (`effects`, `ambience`, `music`, spis w `sfx/library.json`). Najpierw bierzemy stamtąd, generujemy tylko brakujące i dopisujemy do repo.
- **Proceduralne SFX (`tools/sfx_proc.py`):** strona eksportuje `window.EV = [{t,type,gain,pan}]`, skrypt robi stem co do próbki. Typy: `pen`, `ruler`, `letter`, `stamp`, `paper`, `tick`, `wood`, `creak`, `whoosh`, `pop`, `ding`, `thump`, `click`, `rumble`. Kreślenie, stempel, pop, tyk → stem „Efekty komediowe”; drewno i ruch maszyny → „Akcja”. Efekty z biblioteki strona eksportuje jako `window.SFX = [{t,f,stem,db}]` (czasy liczone z tej samej matematyki ujęć). Whip pan i przelot kamery (sekcja 2b) dostają `whoosh` zsynchronizowany z profilem prędkości kamery. Hook-gag z sekcji 0 dostaje dźwięki kreskówkowe (`boing`, `tok`, `pop`).
- **Cisza przed kulminacją:** 0,3–0,5 s przed kluczowym zdarzeniem mechanizmu, pierwszy dźwięk po ciszy to to zdarzenie. Liczy się jako nasza jedna pauza na film.

## 2. Ujęcia (z timestampów lektora)
- Długość ujęcia = zdanie lektora; cięcia wewnątrz zdania na słowach (start = start słowa − 0,12 s). Każde ujęcie: akcja + przyczyna–skutek w jednym kadrze, żadnych pustych kadrów.
- **Klatka 1 = skutek w ruchu** (kamień w locie, mur pęka, wróg pod otworem, absurdalny skutek z hook-gagu z sekcji 0), nigdy maszyna w spoczynku, karta tytułowa ani plan ogólny. Działa jak miniatura. **Test:** czy ktoś bez angielskiego i bez dźwięku po 1 s wie, co tu jest dziwnego? Jeśli nie, zmieniamy kadr.
- **Zmiana obrazu co 1,5–2,5 s przez cały film** (45–60 s ≈ 22–35 ujęć): cięcie, ruch kamery albo nowy element. Te same 2–3 plany z wielu kątów zamiast nowych scen. **Każde ujęcie świata ma własny ruch kamery z sekcji 2b**, więc obraz zmienia się też wewnątrz ujęcia.
- **Jedna nowa rzecz naraz:** każdy takt dokłada jedną część, strzałkę albo etykietę. Licznik, stempel i etykieta nie w tym samym takcie (odstęp ≥ ok. 0,5 s); wyjaśnione części szarzeją. (Dotyczy informacji wyjaśniającej; żywe tło z sekcji 2a tej zasady nie łamie.)
- **Kontekst pokazany, nie opowiedziany:** data jako obiekt w scenie, geografia jako ujęcie z lotu ptaka do ok. 5 s.
- **Kolory frakcji i znak bohatera:** każda strona ma stałą paletę, bohater jeden rozpoznawalny znak widoczny w każdym ujęciu i na miniaturze. Powracająca postać-rekwizyt (np. płomień z twarzą w #02) niesie gagi miną.
- Różnorodność kątów (z góry, przez ramię, szeroki, zbliżenie, dźwig, POV).
- **Kadr liczony, nie zgadywany:** kluczowe punkty ujęcia (bohater, miejsce akcji) muszą mieścić się w strefie bezpiecznej (x 6–84%, y 8–74%), kamera ok. 1,5× dalej niż „na oko” (sekcja 2b); dwa obiekty w kadrze = szerszy fov albo odsunięcie. Kamera nigdy w bryle ani za obiektem planu; po odsunięciu arkusz klatek i test z sekcji 2c.
- Kadr pionowy jest wąski (poziomy fov ≈ 0,6 pionowego); dwa obiekty → fov ≥ 55° albo odsunięcie. Kamera nigdy w drzewie, za pagórkiem, za krawędzią terenu ani za innym obiektem planu (np. własny statek przed kadrem); po odsunięciu sprawdzamy arkusz klatek i test z sekcji 2c.
- **Postacie grają twarzą do kamery (decyzja Marka 25.11.2026):** postać, która w ujęciu coś robi albo reaguje, ma twarz zwróconą do kamery (najwyżej ¾ profilu); tyłem może stać tylko tło i tłum. Kierunek postaci ustawiamy względem kamery z klatki kluczowej ujęcia, nie „na oko”. Sprawdza to test z sekcji 2c.
- Zbliżenia rekwizytów: rekwizyt powiększony, cały w kadrze.
- Podgląd: szkic MP4 540×960 z dźwiękiem + arkusz klatek + mikser → bramka sceny `eng/qa/qa_scene.mjs` (sekcja 2c) → poprawki → render.
- Czas w kodzie ujęć zawsze przez `ws(i)` / `SH.<id>.s`, nigdy stałe sekundy.

## 2a. Gęstość szczegółów sceny (decyzja Marka 20.11.2026, w stylu cartoon od #20)
Cel bez zmian: każdy kadr to bogaty, żywy świat, nie makieta z jedną rzeczą na pustym polu (Mark przy pilocie: „bogate, żywe światy z wieloma detalami”). Szczegóły budujemy razem ze sceną, nie jako poprawki po arkuszu klatek.
- **Trzy warstwy w ujęciu:** (1) pierwszy plan: 3–5 rekwizytów epoki i miejsca; (2) plan główny: bohater, maszyna lub budynek z pełnym detalem; (3) tło: 5+ elementów (budynki, drzewa, ludzie, zwierzęta, flagi, dym). Cel: ok. 12–15 rozpoznawalnych elementów w kadrze.
- **Mikro-życie:** postacie tła i rekwizyty mają własne pętle, cząstki (śnieg, pył, bąbelki, iskry), ruch liczony z `t`, deterministyczne ziarno (`seed`).
- **Mikro-gag w tle:** min. 1 drobny gag lub detal na ujęcie, działa w samym obrazie (sekcja 0), nigdy z ofiar.
- **Charakter epoki i miejsca** po krótkim researchu; każda postać ma wyróżnik (kolor, nakrycie głowy, rola), brak klonów w jednym kadrze.
- **Hierarchia uwagi:** bohater i miejsce akcji mają najwyższy kontrast; tło wyciszone (mgła `fog`, rozmycie głębi `blur`); szczegóły nie zasłaniają akcji ani etykiet. Hierarchia uwagi ma pierwszeństwo przed gęstością.
- **Biblioteka rekwizytów:** `props.js` (`makeProps(L)`: `grp, mesh, rb, cyl, ball, mat, glow, sign, panel`) rozbudowujemy z każdym odcinkiem; używamy buildera ponownie, układ i dobór zmieniamy (sekcja 8).
- **Kontrola na arkuszu klatek:** test pustki, liczba elementów, czytelność bohatera na telefonie, czy tło żyje (ruch między dwiema klatkami tego samego ujęcia).

## 2b. Kamera i efekty obrazu (styl cartoon, obowiązuje od #20)
- **Kamera w zestawie zawsze robi najazd (zoom)**; każde ujęcie świata ma własny ruch (najazd, dryf, odjazd, whip, orbita, przelot). Cięcia maskujemy ruchem lub zgodnym kierunkiem; cięcie bez ruchu tylko na puentę lub pauzę komediową. Menu ruchów i dobór do treści jak dotychczas (odjazd z detalu na starcie, whip na zmianę miejsca, orbita przy reakcji).
- **Dystans (decyzja Marka 10.12.2026):** kamera była wszędzie za blisko dla 9:16. Globalny `DIST` w `cam()` ×1,5 większy, słabsze „punche” zoomu, cała scena czytelna w kadrze (sekcja 2). Nie wracamy do zbliżeń, które ucinają postacie.
- **Wygląd (`makeLook`):** płaskie malowane kolory, ciemnobrązowe gładkie kontury na każdej krawędzi (`lineWidth` 1,6 w szkicu), mgła/haze, bloom, rozmycie głębi ostrości (`focus`, `blur`), jedno słońce podążające za filmowanym zestawem, ustawienia światła wg `ENV` (`day`, `room`, `sea`, `snow`, `summer`, `dusk`; dobieramy per ujęcie). Ludzie to płaskie postacie 2D (wycinanki z rysowanymi liniami pędzla) stojące w świecie 3D; wymienne miny niosą gagi.
- **Etykiety i napisy:** tabliczki w scenie (`sign`, `panel`) i czerwone stemple w obrazie; karaoke słowo po słowie z `words.json`, Archivo Black / Silkscreen (sekcja 4).
- **Pokazywanie mechanizmu:** przekrój, półprzezroczysta ściana, model w szklance, tablica w pracowni, lupa na rekwizycie; zawsze w tym samym świecie i stylu, bez osobnego trybu blueprint (odpada od #21).
- Efekty: jedna nowa rzecz naraz (sekcja 2); dźwięki kreskówkowe zsynchronizowane z ruchem (whoosh, boing, plop).

## 2c. Kontrola automatyczna: bramka sceny i bramka pliku (decyzje Marka 10.12 i 21.12.2026)
Arkusz klatek przeoczył przenikania w #20, a stary test (AABB co 0,25 s, postać do 60% wzrostu, bez ścian i rekwizytów) przepuścił nachodzące czołgi w #24. Od 21.12.2026 jeden wspólny moduł `eng/qa/` w repo, bez kopiowania do `scene.js`.
- **Bramka sceny** `node eng/qa/qa_scene.mjs scene/scene.js --kit <kit-cartoon> --out out/qa_scene.json` (ok. 5 s, bez renderu, każda klatka szkicu 15 fps i obie strony przenikania): FAIL = postać w bryle lub przez ścianę (pełny obrys z rysunku, z głową i rękami), dwie postacie w jednym miejscu, ruchomy rekwizyt w nieruchomej bryle, kamera w bryle, cel ujęcia (`focusOn`) poza kadrem dłużej niż 0,5 s. WARN = głowa lub cel pod napisami albo pod przyciskami YouTube (prawa strona, dół 20%), głowa ucięta kadrem, cel lub twarz zasłonięte, postać płaska z boku, kamera ociera się o obiekt, kolizja za mała, by ją zobaczyć. Kolizje poza kadrem pomijamy. Wyjątki: `window.QA_ALLOW = [{match, why}]` w scenie (zawsze z powodem); świecące grafiki (`glow`) i części jednego modelu (< 6 m) nie kolidują ze sobą.
- **Autotest:** `--selftest <t0>` podkłada 5 znanych błędów od sekundy t0 (wybrać moment z dwiema postaciami); bramka sama sprawdza każdy z nich i drukuje `SELFTEST PASS 5/5` albo wskazuje, który przepuściła (od 21.12.2026: tylko na postaciach widocznych w kadrze, skalowane do ich rozmiaru). Uruchamiać po każdej zmianie `qa.js`.
- **Bramka pliku** `python3 eng/qa/qa_file.py film.mp4 --vo audio/lektor.wav --thumb miniatura.png [--draft]`: 1080×1920/30 fps (szkic 540×960/15), h264+aac, długość 10–60 s i nie krótsza od lektora, obraz i dźwięk równej długości, < 99 MB, głośność −21,5…−16,5 LUFS i szczyt ≤ −1 dBTP (zakres jak #24/#25, Mark: „głośność była okej”, bramka nic nie zmienia), brak ciszy ≥ 0,9 s (na starcie ≥ 0,5 s), czarnego obrazu ≥ 0,2 s, zamrożenia ≥ 2 s (WARN od 1,2 s), miniatura 1080×1920 i nie czarna.
- **Dalsze bramki (21.12.2026), wszystkie tylko czytają i kończą się kodem 1 przy FAIL:**
  - **Tekst** `python3 eng/qa/qa_text.py NN-tekst.md voNN.txt NN-publikacja.md` (przed pokazaniem tekstu Markowi, etap 1): checklista z sekcji 1: start od EMOCJA/ZAGADKA/ODPOWIEDŹ OD, 125–170 słów, odpowiedź w drugiej połowie, hook lektora i tekstowy ≤ 6 słów, 2–3 żarty, formuły persony naprawdę w skrypcie, zakazane słowa w tytule/opisie/pierwszych 3 s, „| How It Works #NN”, każdy rok i liczba z lektora w fact-checku (wiersz z kilkoma datami = ostrzeżenie do ręcznego sprawdzenia, np. zgłoszony 1941 vs przyznany 1942 w #26). Dla formatu tekstów od #26.
  - **Synchronizacja** `python3 eng/qa/qa_sync.py words.json lektor.wav --vo voNN.txt --film film.mp4` (po timestampach, przed szkicem): słowa w kolejności, bez nakładania, tekst = skrypt, słowo nie leży w ciszy (wykrywa rozjechane czasy), brak dziur > 1,2 s, film nie dłuższy od lektora o > 1,5 s.
  - **Klatki** `python3 eng/qa/qa_frames.py film.mp4 --sheet arkusz.png` (szkic i finał): obraz jednolity lub czarny = FAIL; pusty środek kadru, miękki obraz, bardzo ciemny/jasny kadr = WARN. Zapisuje arkusz klatek do oceny okiem. Z `--vision` arkusz ocenia też Gemini (klucz w zmiennej `GEMINI_API_KEY`, tylko ostrzeżenia, nigdy FAIL). To pomiar i opinia modelu, nie ocena gustu.
  - **Regresja kitu** `python3 eng/qa/regress.py --kit <kit-cartoon> --fonts <katalog z archivo.woff2 i silk.woff2>` po każdej zmianie `person.js`, `look.js` lub `props.js` (ok. 1 min): uruchamia bramkę sceny na ukończonych filmach i porównuje z `eng/qa/baseline.json`; więcej FAIL niż w bazie = zmiana zepsuła stary film. `--update` zapisuje nową bazę (po świadomej zmianie).
  - **Jedna komenda** `python3 eng/qa/qa_all.py ... --out raport.json` uruchamia wszystkie bramki, których wejścia podano, i zwraca PASS/FAIL oraz listę blokad z podpowiedzią naprawy (parametry w `eng/qa/README.md`). Blokują: każdy FAIL, zasłonięta twarz i ucięta głowa (każde ≥ 0,5 s), cel poza kadrem, pusty środek obrazu, każda uwaga modelu wizyjnego i brak jego oceny.
  - **Pomiar** `python3 eng/qa/measure.py pending` (które filmy czekają na liczby po 48 h) i `measure.py median --last 10` (mediana wyświetleń i zmiana względem poprzednich 10). Recepturę zmieniamy dopiero po 8–10 filmach.
- **Bramka:** obie kończą się kodem 1 przy FAIL. Szkic idzie do Marka dopiero przy PASS bramki sceny (każdy WARN przejrzany na klatce), finał do publikacji dopiero przy PASS bramki pliku. Wynik obu w jednej linii w wiadomości.
- Dalej obowiązuje: arkusz klatek (2 klatki na ujęcie) zostaje jako dodatkowa kontrola oka.

## 3. Technika (styl cartoon, od #20)
1. **Silnik:** zestaw „blender-shorts” (`kit-cartoon/`: `look.js`, `person.js`, `make.mjs`, three.js r187 w przeglądarce bez Blendera) + nasz `props.js`. Scena `scene.js` buduje świat, ustawia ludzi i listę ujęć z czasów `words.json` (czas zawsze z słów, nigdy stałe sekundy). Zakaz tekstur, postaci i nazwy Minecrafta bez zmian. Zestaw wolno rozbudowywać (nowe miny, ruchy, mundury).
2. **Pułapka zestawu:** `person.position.y` to środek postaci (połowa wysokości), nie podłoże; przy przesuwaniu ludzi zachowujemy `man.position.y`.
3. **Oś czasu deterministyczna:** wszystko z `t`; scena renderowalna dla dowolnej listy czasów (`--at`).
4. **Przepływ z podglądem (decyzja Marka 10.12.2026):** (a) **szybki szkic** 540×960, 15 fps, z dźwiękiem (ok. 2,5 min) + arkusz klatek + miks → bramka sceny `qa_scene.mjs` = PASS (sekcja 2c) → **podgląd do Marka (MP4 lub arkusz + mikser), nigdy skok z klatek prosto do finału** → (b) Mark akceptuje i podaje „Miks …” → (c) dopiero wtedy **pełny render 1080×1920, 30 fps**.
5. **Render w chmurze (obowiązujący, zastępuje render na PC):** `node make.mjs scene.js out.mp4`, w chmurze 4 równoległe procesy z listami klatek `--at`, ok. 110 klatek/min, Short 57 s ≈ 15 min; potem sklejenie, dźwięk z `-t <DUR>` (nigdy `-shortest`), MP4 końcowo CRF ~20 / dwuprzebiegowo, < 100 MB (limit GitHuba). Software WebGL ≈ 2 s na klatkę 1080×1920. Chrome na Linuksie: `--use-angle=swiftshader --use-gl=angle --enable-unsafe-swiftshader --no-sandbox` (załatane w `make.mjs`); instalacja `--no-blender` działa przez proxy.
6. **Fonty:** Archivo Black i Silkscreen ładowane przez `FontFace` przed startem (`/scene/fonts/archivo.woff2`, `silk.woff2`); kontrola na pierwszej klatce, że napisy nie są szeryfowe.
7. **Napisy jako warstwa w kadrze:** wszystkie napisy ostre, nigdy jako rozmyta tekstura; kolejność kontroli: pisownia → font → ostrość → kontrast (obwódka) → strefa bezpieczna.
8. **Jakość elementów:** każdy model i rekwizyt rozpoznawalny w 1 s na telefonie; kontrola na arkuszu klatek w pełnej rozdzielczości.
9. **Źródło prawdy:** folder filmu w repo `Gromiasty/shorts-media` (`<film>/src/` z `kit-cartoon/`, `scene.js`, `props.js`, `mixNN.py`; kontrola w `eng/qa/`) i `/mnt/project-files/shorts/<NN>/`; kontener nie przetrwa między czatami. Setup: rzadki klon repo, `npm i`, `pip install scipy soundfile`.
10. Archiwum: silnik voxel/blueprint (`knowledge/claude/eng/`, `claude/tools/`) i wytyczne v8.6 (`shorts-workflow-wytyczne-voxel-v8.6.md`) zostają jako referencja, nie do nowych odcinków.

## 4. Napisy i montaż
- **Jakość tekstów bardzo wysoka:** ostre, bez literówek i przyciętych liter, czytelne w 1080×1920 i w podglądzie telefonu. Kolejność kontroli: pisownia → font (nie zastępczy) → ostrość → kontrast (obwódka) → strefa bezpieczna. Poprawiamy przed renderem.
- **Hook w trzech warstwach:** (1) klatka 1 i pierwsze 3–4 s (sekcja 2; w nich absurdalny hook-gag z sekcji 0), (2) zdanie 1 lektora, (3) **hook tekstowy**, który dokłada stawkę lub obietnicę (w serii: pytanie, na które film odpowiada, np. „NO GUNPOWDER. HOW?”). Napis ≤ 6 słów, stały od klatki 1 do ok. 2 s, kluczowe słowo złote. Karaoke startuje po nim i pomija słowa lecące pod hookiem.
- **Karaoke:** jedna warstwa, 1–3 słowa, aktywne słowo w kolorze (bez skalowania), cięcia na frazach.
- **Strefa bezpieczna:** napisy ok. 60–65% wysokości; nic w dolnych 25% ani prawych 15%.
- **Stałe ustawienia:**
  - Karaoke: Archivo Black 9,2cqw, wielkie litery, biały z czarną obwódką 1,8cqw (`paint-order: stroke fill`), aktywne słowo #e6b543, `top: 60%`, marginesy 5%.
  - Hook: Archivo Black 11,5cqw, obwódka 2,2cqw, `top: 58%`, 2–3 linie.
  - Etykiety: Silkscreen 700, 5,6cqw, podpis 4cqw, białe na #cf3b2c, cienka linia do obiektu, maks. ok. 12 znaków, w kadrze i poza prawymi 15%.
  - Liczniki: tytuł Silkscreen 7,2cqw, wartość Archivo Black 1,9em złota, `top: 8%`.
  - Stemple: Silkscreen 10cqw, białe na czerwonym z białą ramką; tylko na kluczowych liczbach i puentach (maks. ok. 10 znaków), karaoke pomija wtedy te słowa.
  - Teksty w scenie 3D: tekstura canvas 8× (`cvTex(w,h,draw,true)`, `LinearFilter`, mipmapy, maks. anisotropy); `NearestFilter` tylko dla szumu.
  - Blueprint: warstwa HTML/SVG, Archivo Black dla liczb, Silkscreen dla słów, biały na granacie, numerowane czerwone kółka z białą cyfrą.
- **Cyfry zawsze Archivo Black** (w Silkscreen „4” wygląda jak „7”). Liczby na stemplach cyframi.
- **Miks:** każdy efekt normalizujemy do RMS −14 dB względem lektora; muzyka −20 dB; ducking: SFX −6 dB, muzyka −5 dB. Pięć stemów: lektor, efekty komediowe, akcja, muzyka, tło. SFX na każdym cięciu i zwrocie. Narzędzie: `tools/stems.py`.
- **Mikser przed renderem (obowiązkowy):** stemy w podglądzie z suwakami, Mark ustawia poziomy na ucho i wkleja „Miks …”. Finalny miks = stemy × gainy **i nic więcej** (bez kompresora, limitera, loudnorm). Po zmiksowaniu `ffmpeg -af ebur128=peak=true` i podajemy Markowi LUFS (kontrola, nie korekta). Startowe ustawienia: Lektor 0, Efekty komediowe 0, Akcja +7, Muzyka +7, Tło 0 dB (potwierdzone przy #02 z Puckiem).
- Montaż końcowy H.264/AAC, kontrola: arkusz klatek + ffprobe. **Plik do repo < 100 MB** (limit GitHuba; CRF 14 dał 281 MB, CRF 19 126 MB): finalny MP4 kodujemy dwuprzebiegowo `-b:v 10M -maxrate 14M -bufsize 20M -preset slow`, audio AAC 256k, `-movflags +faststart` (50 s ≈ 60 MB).

## 5. Kolejność pracy
1. Emocja + zagadka (sekcja 0), temat „jak to działa?” (wybrany przez Marka z propozycji; **po wyborze dopisujemy go do `shorts-tematy.md`**, sekcja „Wybrane / zrobione”); **przy nasyconym temacie przegląd 3–5 istniejących Shortów i własny kąt** (sekcja 7). Tekst 125–170 słów z testami: hook ≤ 6 słów jako efekt-zagadka, hook tekstowy, **absurdalny hook-gag w obrazie (sekcja 0; zapisujemy go w tekście jako „HOOK-GAG”, bez powtórzenia gagu z poprzednich odcinków)**, formuły persony, emocja, humor i czarne linie, tytuł-paradoks i numer odcinka. → tekst do Marka.
2. Lektor: Gemini TTS Puck → PCM → WAV → tempo → jedna pauza → timestampy (Fish ASR).
3. Scena HTML i ujęcia (jeden świat cartoon, kamera ×1,5 dalej, jedna nowa rzecz naraz, **gęstość szczegółów wg sekcji 2a, ruch kamery w każdym ujęciu świata wg sekcji 2b**: przy planowaniu ujęć przypisujemy każdemu ujęciu świata ruch z menu, zaznaczamy cięcia maskowane ruchem i miejsca przelotów przez otwór; ujęcia blueprint bez ruchu kamery; ujęcia 1–2 to hook-gag z sekcji 0; **postacie grające ustawiamy twarzą do kamery**) → test klatki 1 → arkusz klatek → kontrola jakości i gęstości → **bramka sceny `qa_scene.mjs` = PASS (sekcja 2c)** → szybki szkic 540×960 (sekcja 3, pkt 4).
4. SFX/muzyka → stemy → szkic z dźwiękiem i mikserem → **Mark zatwierdza wersję (ujęcia i miks)** → dopiero wtedy pełny render 1080×1920 w chmurze (sekcja 3, pkt 5). Przed szkicem: bramka sceny = PASS (wynik w jednej linii); przed publikacją bramka pliku `qa_file.py` = PASS i arkusz klatek (2 klatki na ujęcie).
5. Montaż, przegląd klatek, miniatura → wysyłka: **MP4 9:16, miniatura 9:16, tytuł/opis/tagi dla wszystkich platform, tekst przypiętego komentarza** w jednej wiadomości.
6. **GitHub (obowiązkowo przy każdym filmie):** MP4, miniatura i teksty z chmury (push dostępny); commit na `main` repo `Gromiasty/shorts-media`: folder filmu `<film>/` (+ `src/` ze źródłami sceny) z `<film>_short_9x16.mp4` i `<film>_thumbnail.png`, nowe SFX do `sfx/effects|ambience|music/` z wpisem w `sfx/library.json` (nazwa, prompt, film, data). Link do repo w wiadomości dla Marka.
7. Po 48 h liczby ze wszystkich platform → `shorts-wyniki.md`. Po 4–5 filmach przegląd mediany.

## 6. Publikacja
- **Miniatura 9:16 razem z filmem:** PNG 1080×1920 z tej samej sceny (`render.html?render`), kadr bohatera z 1–2 s (zgodny z klatką 1), napisy ukryte; góra 3–5 słów Archivo Black (biały, czarna obwódka, kluczowe słowo złote), dół czerwony stempel Silkscreen („HOW IT WORKS #02”). Tekst nie powtarza tytułu, ważne rzeczy w środkowym kwadracie, bez prawdziwych osób i logo. 2–3 kandydaci, wybieramy najczytelniejszą akcję (kandydat: absurdalny skutek z hook-gagu, np. strzała i Księżyc z miną). Plik `<film>_thumbnail.png`.
- **Tytuł = paradoks lub pytanie** prostym językiem, nie nazwa maszyny („The Box of Rocks That Broke Castle Walls”), z własnym kątem względem konkurencji. Bez „Minecraft” i „kids” w tytule, opisie i hashtagach.
- **Marka serii:** „HOW IT WORKS #NN” w tabliczce w scenie, na stemplu miniatury i na końcu tytułu („… | How It Works #2”); nie jako karta w klatce 1. Wszystkie odcinki w playliście „How It Works”.
- **Słowa w miniaturze, tytule i pierwszych 3 s:** bez „murder”, „kill”, „dead”, krwi i makabry; „murder holes” obrazem i neutralnie („holes in the ceiling”), nazwa dopiero w etykiecie.
- **Język filmu w Szczegółach = angielski** (sprawdzać przy każdym uploadzie).
- **Opis Shorta:** tytuł, opis, #shorts + 2–3 hashtagi, 5–8 tagów, credits i źródła. Teksty od razu dla YouTube Shorts, TikToka i Reels (ten sam MP4 i miniatura).
- **Przypięty komentarz zaraz po publikacji**, rotacja trzech typów: (1) „albo–albo”, (2) wybór kolejnego odcinka („Which machine should we break next: ballista or Greek fire?”) i realnie robimy wybrany, (3) sporna, ale prawdziwa teza („A longbow beats a crossbow. Change my mind.”). Na TikToku i Reels to samo w pierwszej linii opisu. Odpowiadamy na każdy komentarz.
- **Godzina:** 18:00–20:00 czasu niemieckiego, zawsze ta sama; gdy Studio pokaże szczyt widowni, ok. 1 h przed nim.
- **Rytm:** min. 3 filmy tygodniowo, maks. 1 dziennie (osobna pula testowa, czysty pomiar po 48 h). Model „mało filmów, bardzo dopracowanych”.
- **Buffer:** MP4 i miniatura leżą w repo `Gromiasty/shorts-media` (sekcja 5, krok 6), Buffer dostaje link `https://raw.githubusercontent.com/Gromiasty/shorts-media/main/<film>/<plik>.mp4`. Najpierw szkice do akceptacji Marka, potem „wyślij teraz” na YouTube, TikToka, Instagram. Ograniczenia: brak pierwszego komentarza na IG, brak własnej miniatury (podmiana i przypięty komentarz ręcznie).
- **Test hooka na starym filmie:** nowe pierwsze 3 s jako nowy upload na TikToku i Facebooku. Miernik FB: 3-sekundowe ÷ wszystkie (stan 12.11: 36%, cel > 50%).

## 7. Seria „jak to działa”
**Zakres (decyzja Marka 19.11.2026):** „How It Works” = jak i dlaczego działały rzeczy dawnych cywilizacji. Oprócz maszyn i wynalazków także: dlaczego Egipcjanie, Rzymianie itd. coś robili, co dawały różne budynki, jak wyglądała i działała broń, materiały (np. brąz vs stal). Dalej bez anegdot WW1/WW2 w czasie serii; jedna obietnica kanału: „jak to działało”. Wybrane, zaplanowane i zrobione tematy: `shorts-tematy.md` (nie powtarzamy).

**Tematy z początku serii:** trebusz (#01), ogień grecki (#02), kusza vs łuk długi (#03, A/B), balista, onager, wieża oblężnicza, brona i „otwory morderców”, taran z dachem, most zwodzony. Dalsze pomysły i plan na #05–#10 (beton, akwedukt, Helepolis, brąz vs żelazo, Partenon, sejsmoskop): `shorts-tematy.md`. Seria 8–10 filmów, jedna obietnica kanału.

**Szkielet (dla 45–60 s mechanizm ma 3–4 kroki):**
0. Hook-gag „oczekiwanie → rzeczywistość” w pierwszych 3–4 s (sekcja 0).
1. Klatka 1 = skutek w ruchu; zdanie 1 ≤ 6 słów o efekcie; hook tekstowy = pytanie.
2. Zwrot „No X. Just Y.”.
3. Mechanizm w blueprincie, 3–4 kroki, każdy = jedno zdanie = jedno ujęcie, z liczbą lub proporcją w obrazie, jedna nowa część na takt. Trebusz: naciąg kołowrotem, przeciwwaga, proca, wypięcie w zwolnionym ×1/10 (napis „×1/10”, cisza przed nim, pierwszy dźwięk po ciszy to ten styk), zasięg linijką w skali. Dla budynku lub materiału: przekrój zamiast mechanizmu (np. hypocaust pod podłogą łaźni, przekrój miecza z brązu i stali).
4. Eskalacja „But… wasn't enough” ok. 2/3 filmu (u trebusza proca). Odpowiedź na zagadkę dopiero w drugiej połowie.
5. Stawka w 2 liczbach jako stempel/licznik. Liczby bez obrazu nie trzymają na początku (po 10 s albo jako licznik).
6. Dowód historyczny z humorem „w górę”.
7. Pętla: ostatnie słowa wchodzą w zdanie 1, ostatnie ujęcie = klatka 1.
- Jedna idea = jedno zdanie = jedno ujęcie. Emocja domyślnie WOW, humor w minach postaci i w personie.
- **A/B co 2–3 odcinki:** porównanie dwóch wariantów (kusza vs łuk długi, trebusz z procą vs bez, prosty vs zygzakowaty mur, brąz vs stal). Jedna zmienna, dwa wyniki widoczne bez dźwięku w ok. 5–8 s; wariant w blueprincie, skutek w świecie; zdarzenia co 1–2 s. Sam format nie zastąpi mocnej klatki 1 i hooka.
- **Nasycone tematy = własny kąt:** przed tekstem przegląd 3–5 istniejących Shortów (tytuł, hook, klatka 1), wybór kąta, którego nie mają: A/B, „you are the attacker”, blueprint z liczbą, zaskakujący skutek.
- **Format „you” (kąt wewnątrz serii):** hook w 2 s w drugiej osobie → kontekst obrazem do ok. 5 s → stawka → eskalacja krokami → kulminacja → skutek → twist sceptyka → pętla do klatki 1. Naturalne miejsce na przelot przez otwór i orbitę z sekcji 2b (wejście do zamku, reakcja obrońcy).
- **Inspiracja z outlierów:** kopiujemy format (sposób podania), nie temat. Kanały referencyjne: Zack D. Films, Jared Owen, Animagraffs, Simple History, Casual Navigation, Historically, Hoog, The Fat Electrician.
- **Menu pomysłów na pokazanie mechanizmu (opcjonalne, w stylu cartoon):** lupa przekroju (kółko z drugą kamerą), ścieżka siły jednym kolorem (przeciwwaga → ramię → proca → kamień → cel), kolor wg układu (energia żółta, przeniesienie zielone, sterowanie fioletowe; do decyzji Marka), słupki i linijka w skali modelu, stop-klatka z czerwonym kółkiem (otwieracz klatki 1), fala podnoszenia powtarzalnych części.

**Pomiar po 48 h (wpis w `shorts-wyniki.md`):**
- **YouTube:** „Kontynuowało” ≥ 70%; czas oglądania ÷ wszystkie wyświetlenia (przy 45–60 s cel: ok. 20+ s oglądania); wyświetlenia po 24 h > ok. 2 500 = wyjście z puli testowej; lajki ≥ 2%; komentarze; suby. Wykres „Utrzymanie uwagi” czytamy na pełnym ekranie: sekunda największego spadku + co mówi lektor.
- **Facebook:** 3-sekundowe ÷ wszystkie. **TikTok:** > 350 wyświetleń = przejście pierwszej partii.
- **Wnioski:** przy ok. 1 200 wyświetleniach różnica < ok. 6 pp w „Kontynuowało” to szum. Seria jest jednym pakietem (format, styl, głos, zagadka, persona, numeracja), oceniana medianą całości. **Kamera z sekcji 2b i hook-gag z sekcji 0 są stałą częścią pakietu od pierwszego odcinka, który je ma; w `shorts-wyniki.md` zaznaczamy, od którego odcinka obowiązują (#07 ma hook-gag, #08 pierwszy ma też kamerę 2b), żeby porównać medianę przed i po (po serii 8–10 filmów, nie po pierwszym użyciu).** Szczególnie patrzymy na „Kontynuowało” w pierwszych 3 s i wykres utrzymania w ujęciach 1–2.

## 8. Czego nie robimy
- Render przed akceptacją wersji przez Marka (decyzja 23.11.2026).
- Wersja 16:9 i miniatura 16:9 (decyzja Marka 18.11.2026): tylko Short 9:16.
- Autodubbing na inne języki (decyzja Marka 17.11.2026).
- Loudnorm i mastering (plik = mikser), napisy wolniejsze niż bramka Shorts (min. 1,8 s na napis, karta tytułowa 4 s), style z generatorem obrazów (także malowany 2D z AI wideo, jak w filmie-inspiracji z sekcji 2b: kopiujemy ruch kamery, nie wygląd), próbki instrumentów 1,35 GB.
- **Mocne rozmycie ruchu i głębi ostrości** powyżej ustawień z sekcji 2b (decyzja Marka 24.11.2026: ma być tylko lekko widoczne).
- **Statyczne ujęcia świata** bez ruchu kamery (decyzja Marka 24.11.2026).
- Kamera zbyt blisko dla 9:16 i mocne „punche” zoomu (decyzja Marka 10.12.2026).
- **Grające postacie tyłem do kamery, przenikanie rekwizytów i postaci przez bryły oraz kamery przez obiekty** (decyzje Marka 25.11 i 10.12.2026); szkic z niezerowym wynikiem testu kolizji bez wpisanego wyjątku (sekcja 2c).
- **Film bez absurdalnego hooka w obrazie** (decyzja Marka 24.11.2026) oraz **ten sam absurd w kolejnych odcinkach** (Minigun, Księżyc): każdy film dostaje nowy motyw i nową ofiarę. Absurd bez ludzi, zwierząt i gore w roli ofiary, bez realistycznych dźwięków broni.
- Szablon, w którym zmienia się tylko temat (ryzyko „inauthentic content”): strukturę, kadry i dźwięk zmieniamy między odcinkami; stała jest persona i marka. Dotyczy też rekwizytów z `tools/props.js` i ruchów kamery z sekcji 2b: ten sam builder i ten sam rodzaj przelotu tak, ten sam układ sceny i ta sama sekwencja ruchów w każdym odcinku nie.
- Styl voxel i tryb blueprint w nowych odcinkach (od #21; zastąpione stylem cartoon z #20, decyzja Marka 11.12.2026). Generatory obrazów i malowany 2D z AI wideo nadal odpadają. Blender jako program nie jest używany (zestaw działa w przeglądarce).
- Szczegóły, które zasłaniają akcję, etykiety albo bohatera (sekcja 2a: hierarchia uwagi ma pierwszeństwo przed gęstością).
