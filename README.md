# El Dorado – ein Expeditionstagebuch

In Quito geht es noch um Gold und Zimt. Ein paar Monate später zählt für die Reisenden vor allem, ob sie am nächsten Flussufer etwas zu essen finden. Für mein Schulprojekt wollte ich zeigen, wie sich das Ziel der Reise unterwegs verändert. Deshalb beginnt die Website mit einer Karte. Wer einem Ort auf der Route folgt, kann dort nachlesen, was Mateo in diesem Moment beschäftigt.

**[Zur interaktiven Karte](https://lasseabi.github.io/el-dorado/)**

Die Route orientiert sich an der Expedition von Pizarro und Orellana. Mateo de Ávila ist ein erfundener Erzähler. Seine zwölf Tagebucheinträge erzählen die Reise aus der Sicht von jemandem, der unterwegs vieles nur vom Hörensagen kennt.

## Kartenorte und Tagebuchblätter

Die 13 anklickbaren Punkte entsprechen den Orten auf der Originalkarte. Sie sind den Tagebuchblättern nach Ort und Reisezeit zugeordnet. Mehrere Siedlungen desselben Flussabschnitts können zum selben Blatt führen. Die Blätter 2, 3 und 6 beschreiben Reiseabschnitte ohne eigenen markierten Ort; sie sind über die Tagebuchliste erreichbar. Blatt 12 nennt keinen genauen Ort und wird erst nach erfolgreichem Abschluss der Akte freigeschaltet. Beim Zoomen passt sich der Maßstabsbalken an, damit man die Entfernungen auf dem Fluss einschätzen kann.

## Die Akte El Dorado

Beim Ausprobieren ist mir aufgefallen, dass man die Reise einfach nach Blattnummern sortieren konnte. Damit war die Lösung schon verraten. Im Spiel sind die Textspuren deshalb zunächst undatiert. Um sie zu ordnen, muss man zum Beispiel überlegen, was der Hunger im Lager damit zu tun hat, dass ein Teil der Gruppe allein weiterfährt.

Danach sucht man zu einer Behauptung den passenden Beleg. Klingt Mateo so sicher, weil er etwas selbst gesehen hat? Oder erzählt er nur weiter, was jemand im Lager gesagt hat? Wer zwischen zwei Zitaten schwankt, kann den ganzen Eintrag direkt in der Aufgabe öffnen. Zum Schluss sucht man die Stelle, an der Mateo zum ersten Mal klar ausspricht, wofür die Gruppe überhaupt noch weiterfährt. [Die Akte ausprobieren](https://lasseabi.github.io/el-dorado/akte/)

## Die Website auf dem eigenen Rechner starten

**Zum Anschauen im Unterricht genügt ein Browser.** Über diesen Link lassen sich Karte, Tagebuch und Spiel direkt öffnen: [El Dorado online starten](https://lasseabi.github.io/el-dorado/).

Wer das Projekt auf dem eigenen Rechner ausführen möchte, kann unter **Windows** diese Schritte durchgehen. Für die Einrichtung wird eine Internetverbindung benötigt.

1. **Node.js installieren.** Auf der [Downloadseite von Node.js](https://nodejs.org/en/download) Version 24 für Windows wählen, das Installationsprogramm öffnen und den vorgeschlagenen Einstellungen folgen. Node.js führt das Projekt auf dem Rechner aus.
2. **Das Projekt herunterladen und entpacken.** [Projekt als ZIP herunterladen](https://github.com/lasseabi/el-dorado/archive/refs/heads/main.zip). Im Downloads-Ordner mit der rechten Maustaste auf die ZIP-Datei klicken und **Alle extrahieren** wählen. Den entpackten Ordner öffnen und so weit in den Unterordner wechseln, bis die Datei **package.json** neben den Ordnern **app** und **components** zu sehen ist.
3. **Die Eingabeaufforderung in diesem Ordner öffnen.** Oben im Datei-Explorer in die Adressleiste klicken, `cmd` eingeben und **Enter** drücken. Im neuen Fenster werden die folgenden Befehle eingegeben, jeweils eine Zeile auf einmal.
4. **Die benötigten Pakete einrichten.** Zuerst `npm install --global pnpm@11.25.0` eingeben und **Enter** drücken. Damit wird der Paketmanager pnpm installiert. Sobald wieder eine Eingabe möglich ist, `pnpm install --frozen-lockfile` eingeben und **Enter** drücken. Dieser Befehl lädt die für das Projekt festgelegten Paketversionen herunter.
5. **Die Website starten.** Im selben Fenster `pnpm dev` eingeben und **Enter** drücken. Sobald „Ready“ erscheint, im Browser [die lokale Startseite öffnen](http://127.0.0.1:3000/el-dorado/). Falls im Fenster eine andere Portnummer als 3000 steht, diese Zahl auch in der Adresse einsetzen. Das Fenster während der Nutzung geöffnet lassen.

Mit **Strg + C** im Befehlsfenster lässt sich die Website beenden. Beim nächsten Mal genügt es, die Eingabeaufforderung wieder im Projektordner zu öffnen und `pnpm dev` auszuführen.
