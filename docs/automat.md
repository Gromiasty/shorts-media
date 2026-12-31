# Tryb automatyczny (urlop Marka) – instrukcja dla zadania z harmonogramu

Mark jest niedostępny. Nikt nie zatwierdza tekstu ani podglądu; zamiast tego działają bramki poniżej. Bramka z instrukcji projektu "zatrzymaj się na akceptację tekstu" jest w tym trybie ZASTĄPIONA bramkami automatycznymi (wyraźne polecenie Marka z 21.12.2026: "stworzy film i go opublikuje bez mojej interwencji").

## Krok po kroku (jeden film na przebieg)
1. Przeczytaj docs/shorts-workflow-wytyczne.md (v9.0 cartoon), docs/shorts-wyniki.md, docs/shorts-tematy.md i memory projektu (shorts-pipeline.md, cartoon-style-pilot.md). Klucze: /mnt/project-files/knowledge/env.md (NIGDY nie wypisuj ani nie commituj wartości).
2. Temat: pierwszy niewykorzystany z shorts-tematy.md (sprawdź shorts-wyniki.md i katalogi w repo, żeby nie powtórzyć). Gdy fakt sporny/mit – pomiń, weź następny.
3. Tekst wg checklisty z instrukcji projektu (125–170 słów, hooki ≤ 6 słów, zakazane słowa kill/murder/dead/krew/Minecraft/kids w tytule, miniaturze, pierwszych 3 s i opisie, test czarnego humoru). Fact-check: min. 2 źródła, zapisz w pliku tekstu. Bramka: jeśli któryś punkt nie przechodzi – popraw (max 2 próby), potem pomiń temat.
4. Lektor Puck (Gemini TTS), timestampy whisper (16 kHz), SFX/miks domyślne gainy, szkic 540x960 15 fps, test kolizji = 0 (bramka twarda), kontrola długości 45–59 s i głośności ok. -14 LUFS (bramka twarda). Bramki jakości: `python3 eng/qa/qa_all.py --text NN-tekst.md --vo voNN.txt --pub NN-publikacja.md --words words.json --lektor lektor.wav --scene scene.js --kit <kit-cartoon> --film film.mp4 --thumb t.png --vision --out raport.json` (przed szkicem: text+sync+scene, po renderze: file+frames; opis w eng/qa/README.md; kod 1 = FAIL = nie publikuj, napraw wg 'hint' w blockers, max 2 próby; --vision wymaga GEMINI_API_KEY). Max 2 próby naprawy, potem pominięcie.
   Przed bramką sceny uruchom `node eng/qa/qa_scene.mjs --selftest` (bez argumentu lub z t0=2; przy wyniku "NIE PODŁOŻONO" ponów z t0=25). Oczekiwany wynik: "SELFTEST PASS 5/5" (kod 0); inaczej nie ufaj bramce sceny i pomiń film.
5. Render finalny 1080x1920 (4 workery, ~15–20 min), MP4 CRF 20 < 100 MB.
6. Commit i push do Gromiasty/shorts-media (main): folder filmu z final/, tekst, publikacja, wiersz w docs/shorts-wyniki.md (pola "do wpisania po 48 h"). Brak kluczy w commicie.
7. Publikacja (stan po próbie #27): wynik przebiegu publikujesz od razu po renderze i przejściu bramek (mode shareNow), kanały Buffer (organizationId 6afaef68c358d3a4df439e0f): IG 6afaf039ece6dfde5fe32b18, TikTok 6afaf00cece6dfde5fe329e9 (YouTube nie przez Buffer, patrz niżej); wideo jako {video:{url: surowy URL raw.githubusercontent.com z gałęzi main}} (najpierw wypchnij film na main; upload_asset jest zablokowany). Facebook: api.buffer.com GraphQL createPost, klucz BUFFER_API_KEY_FB, ID kanału i organizacji FB z notatek projektu (shorts-pipeline.md, cartoon-style-pilot.md), reel, shareNow.
   - YOUTUBE TYLKO PRZEZ ZERNIO (decyzja Marka 31.12.2026, Buffer na planie Free odrzuca YouTube): po wypchnięciu filmu na main uruchom raz `python3 /mnt/project-files/tools/yt_zernio.py <folder repo> <folder filmu> <NN> <numer commita z filmem>`. Skrypt sprawdza dublowanie i zwraca link. Przy błędzie nie ponawiaj w ciemno: sprawdź kartę Shorts kanału, zapisz błąd i zgłoś.
   - Przed publikacją sprawdź list_posts: jeśli film o tym temacie/pliku już jest wysłany, nie dubluj.
8. Po publikacji sprawdź get_post / status, i zapisz wynik w shorts-wyniki.md.

## Porażka
Film, który nie przejdzie bramki, NIE jest publikowany: dopisz wiersz "POMINIĘTY: powód" w docs/shorts-wyniki.md i commit. Po 3 pominięciach/niepowodzeniach z rzędu: nic nie publikuj, zapisz alarm w shorts-wyniki.md.
Odpowiadaj po polsku, krótko.
