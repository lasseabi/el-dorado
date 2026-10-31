# El Dorado auf GitHub Pages

1. Auf GitHub ein öffentliches Repository namens **el-dorado** mit dem Standardbranch **main** erstellen.
2. Unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** wählen.
3. Dieses ZIP entpacken und seinen **Inhalt** direkt ins Repository übernehmen. Im Stamm müssen unter anderem package.json, app/ und **.github/workflows/pages.yml** liegen. Nicht das ZIP oder einen zusätzlichen übergeordneten Ordner hochladen. Mit GitHub Desktop: Repository klonen, Dateien hinein kopieren, auf main committen und pushen.
4. Unter **Actions → El Dorado auf GitHub Pages** warten, bis Build und Veröffentlichung erfolgreich sind. Falls die Dateien vor der Pages-Aktivierung hochgeladen wurden: **Run workflow** wählen.
5. Unter **Settings → Pages → Visit site** öffnen. Die Adresse lautet https://DEIN-NAME.github.io/el-dorado/. Jeder weitere Push auf main aktualisiert die Website.

Es ist ein normales Projekt-Repository vorgesehen, keine Benutzerwebsite namens NAME.github.io. Der Workflow übernimmt den Repositorynamen als Pfad. Keine Schlüssel, kein eigener Server und keine eigene Domain erforderlich.

Lokal testen: Mit Node.js 24 und pnpm 11.25.0 zuerst pnpm install --frozen-lockfile, dann pnpm dev ausführen. Adresse: http://localhost:3000/el-dorado/. Mit pnpm build entsteht der statische Export im Ordner out/. Karte, zwölf Tagebuchblätter und Lernspiel laufen im Browser.

Projekt: Lasse Hammann.
