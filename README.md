# React – GitHub Pages

Filer som skal lastes opp til repoet:
- index.html
- manifest.webmanifest
- sw.js
- favicon.svg
- icon-192.png, icon-512.png
- icon-192-maskable.png, icon-512-maskable.png

## Slik publiserer du (GitHub Pages)
1. Gå til https://github.com og logg inn (lag konto om du ikke har).
2. New repository → gi den f.eks. navnet `react` → Public → Create.
3. "Add file" → "Upload files" → dra inn ALLE filene over → Commit changes.
4. Settings → Pages → Source = "Deploy from a branch", Branch = `main`,
   mappe = `/ (root)` → Save.
5. Vent ~1 min. Adressen blir: https://DITTBRUKERNAVN.github.io/react/
6. Åpne adressen i Chrome på Android → ⋮ → "Installer app".

Husk: Chrome-flagget "Experimental Web Platform features" må være på for BlazePod (Web Bluetooth).

## Oppdatere appen senere
Last opp ALLE filene fra den nye zip-en, også sw.js. Det er sw.js som forteller
Chrome at det finnes en ny versjon. Neste gang appen åpnes, kommer banneret
"Ny versjon tilgjengelig". Trykk Oppdater.

## Ekte slaglyd (valgfritt)
Last ned padel-slaget fra ElevenLabs (Sound Effects), lagre som `hit.mp3`, og legg
den i repoet ved siden av index.html. Appen bruker den automatisk; uten fila
spilles en syntetisk slaglyd.
