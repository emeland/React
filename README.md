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
4. Settings → Pages → "Build and deployment": Source = "Deploy from a branch",
   Branch = `main`, mappe = `/ (root)` → Save.
5. Vent ~1 min. Adressen blir: https://DITTBRUKERNAVN.github.io/react/
6. Åpne adressen i Chrome på Android → ⋮ → "Installer app" / "Legg til på startskjerm".

Husk fortsatt: Chrome-flagget "Experimental Web Platform features" må være på for BlazePod (Web Bluetooth).
