// Lasse Hammann · El Dorado
export interface JournalEntry {
  id: number;
  title: string;
  date: string;
  location: string;
  content: string;
}
export interface MapHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  journalPage: number;
}
// Pixel centres measured on the supplied 1536 × 707 map; stored as percentages.
const hotspot = (id: string, label: string, px: number, py: number, journalPage: number): MapHotspot => ({ id, label, x: px / 1536 * 100, y: py / 707 * 100, journalPage });
export const mapHotspots: MapHotspot[] = [
  hotspot("quito", "Quito 2/41", 213, 300, 1),
  hotspot("el-barco", "El Barco 11/41", 271, 310, 4),
  hotspot("pizarro", "Pizarro Camp 12/41", 305, 312, 5),
  hotspot("aparia-februar", "Aparia Village 2/42", 363, 360, 7),
  hotspot("aparia-april", "Aparia Village 2–4/42", 530, 443, 8),
  hotspot("omangua", "Omangua’s Village 5/42", 705, 391, 9),
  hotspot("la-loza", "Pueblo de La Loza", 757, 422, 9),
  hotspot("los-bobos", "Pueblo de los Bobos", 847, 443, 9),
  hotspot("vicioso", "Pueblo Vicioso 5/42", 889, 428, 9),
  hotspot("corpus-christi", "Corpus Christi Village 6/42", 978, 414, 10),
  hotspot("gibbets", "Province the Gibbets", 1010, 405, 10),
  hotspot("amazons", "Battle with Amazons", 1056, 389, 10),
  hotspot("marajo", "Marajo Island 8/42", 1333, 283, 11),
];
export const journalEntries: JournalEntry[] = [
{
 id: 1, title: "18. Februar 1541: Quito", date: "18. Februar im Jahre des Herrn 1541 – Quito", location: "Quito",
 content: `Heute beginnt unsere Reise.

Don Gonzalo Pizarro führt uns von Quito nach Osten. Zahlreiche Männer, Pferde und einheimische Träger begleiten die Unternehmung. Auch ich werde mit ihnen ziehen. Als Bruder des Dominikanerordens soll ich den Männern geistlichen Beistand leisten und den Glauben in jene Gebiete tragen, die vor uns liegen.

Seit Tagen wird im Lager von den Reichtümern des Ostens gesprochen. Von Zimt ist die Rede, von Gold und von einem geheimnisvollen Herrscher, den manche El Dorado – den Vergoldeten nennen.

Einige Soldaten sprechen bereits davon, wie sie ihren zukünftigen Reichtum verwenden werden.

Ich muss gestehen, dass auch mich die Neugier erfasst hat. Was mag hinter diesen gewaltigen Bergen liegen?

Vor unserem Aufbruch sprach ich ein Gebet mit den Männern.

Möge Gott unsere Reise schützen und uns davor bewahren, dass die Hoffnung auf Reichtum größer wird als unser Glaube.

Noch wissen wir nicht, welche Prüfungen vor uns liegen.

In nomine Domini, proficiscimur.
Im Namen des Herrn brechen wir auf.`
},
{
 id: 2, title: "27. März 1541: Östlich der Anden", date: "27. März im Jahre des Herrn 1541 – Östlich der Anden", location: "Östlich der Anden",
 content: `Seit unserem Aufbruch sind mehrere Wochen vergangen.

Die Reise ist beschwerlicher, als viele erwartet hatten. Regen durchnässt unsere Kleidung, die Wege sind steil und der Boden verwandelt sich unter unseren Füßen in Schlamm.

Einige Tiere haben die Strapazen bereits nicht überstanden.

Dennoch hält sich die Hoffnung unter den Männern.

Immer wieder hören wir Geschichten über das Land vor uns. Manche berichten von Zimt, andere von reichen Herrschern und Gold.

Mit jeder Weitergabe scheint die Geschichte größer zu werden.

Heute erzählte ein Soldat, El Dorado könne nur noch wenige Wochen entfernt liegen.

Ich fragte ihn, von wem er dies erfahren habe.

Er wusste es nicht mehr.

Das beunruhigt mich.

Wir kennen dieses Land kaum, und dennoch sprechen manche Männer von El Dorado, als hätten sie seine Mauern bereits mit eigenen Augen gesehen.

Herr, lass uns erkennen, was wahr ist.`
},
{
 id: 3, title: "16. Juni 1541: Im Landesinneren", date: "16. Juni im Jahre des Herrn 1541 – Im Landesinneren", location: "Im Landesinneren",
 content: `Unsere Hoffnung auf das große Zimtland hat einen schweren Schlag erhalten.

Wir haben Zimtbäume gefunden, doch nicht in jener Menge und von jenem Wert, den sich die Männer vorgestellt hatten. Die Mühen unserer Reise scheinen in keinem Verhältnis zu dem zu stehen, was wir hier vorfinden.

Dennoch denkt Don Gonzalo nicht an Umkehr.

Weiter im Osten, so heißt es nun, sollen größere Reichtümer liegen.

Ich beobachte seit einiger Zeit ein seltsames Muster.

Wenn wir das nicht finden, was uns versprochen wurde, verschwindet die Geschichte nicht. Sie wandert nur weiter.

Erst sollte der Reichtum hinter den Bergen liegen. Nun liegt er angeblich hinter dem nächsten Fluss.

Unsere Vorräte werden währenddessen geringer.

Heute teilten sich drei Männer eine Portion, die in Quito kaum für einen gereicht hätte.

Noch sprechen sie von Gold.

Aber immer häufiger sprechen sie auch von Brot.

Vielleicht wird uns diese Reise lehren, welcher Reichtum für einen hungernden Menschen tatsächlich von Bedeutung ist.`
},
{
 id: 4, title: "21. November 1541: El Barco", date: "21. November im Jahre des Herrn 1541 – El Barco", location: "El Barco",
 content: `Seit unserem Aufbruch aus Quito sind viele Monate vergangen. Von der Begeisterung, mit der wir die Reise begonnen haben, ist nur wenig geblieben.

Der Hunger begleitet uns nun jeden Tag.

Unsere Vorräte sind beinahe vollständig aufgebraucht. Immer häufiger müssen wir essen, was wir unterwegs finden können. Heute geschah schließlich etwas, das ich mir beim Aufbruch niemals hätte vorstellen können.

Ein weiteres unserer Pferde wurde geschlachtet.

Die Männer standen schweigend daneben, während das Fleisch verteilt wurde. Niemand beschwerte sich. Niemand wollte auch nur ein kleines Stück verschwenden.

Ich erinnerte mich daran, wie stolz die Soldaten in Quito auf ihre Tiere gewesen waren. Manche hatten davon gesprochen, eines Tages mit Gold beladen zurückzukehren.

Nun essen wir jene Pferde, die unser Gold hätten tragen sollen.

Welchen Wert besitzt Reichtum für einen Menschen, dessen Magen seit Tagen leer ist?

Trotz unserer Not wird weiter an einem Schiff gearbeitet. Mit ihm sollen wir dem Fluss folgen und endlich wieder bewohnte Gebiete erreichen. Don Francisco de Orellana beteiligt sich an den Vorbereitungen.

Vielleicht wird uns dieses Schiff retten.

Vielleicht trägt es uns nur noch weiter von der Heimat fort.

Domine, dirige nos.
Herr, führe uns.`
},
{
 id: 5, title: "26. Dezember 1541: Pizarros Lager", date: "26. Dezember im Jahre des Herrn 1541 – Lager Don Gonzalo Pizarros", location: "Lager Don Gonzalo Pizarros",
 content: `Heute hat Don Francisco de Orellana unser Lager verlassen.

Siebenundfünfzig Männer begleiten ihn flussabwärts. Ich befinde mich unter ihnen.

Unser Auftrag ist aus der Not geboren: Wir müssen Nahrung finden.

Don Gonzalo und die übrigen Männer sind zu erschöpft, um noch lange ohne neue Vorräte auszukommen. Orellana soll deshalb vorausfahren, nach bewohnten Gebieten suchen und anschließend zurückkehren.

Am Morgen sprach ich mit einigen Männern ein Gebet.

Dann bestiegen wir das Schiff.

Die Strömung erwies sich schon bald als stärker, als viele erwartet hatten. Das Wasser trug uns mit großer Geschwindigkeit nach Osten. Noch bevor die Sonne tief stand, erschien mir unser altes Lager bereits unendlich weit entfernt.

Einer der Männer fragte, wie wir gegen diese Strömung zurückkehren sollten.

Niemand antwortete.

Ich versuchte, Zuversicht zu zeigen.

Doch als ich am Abend diese Zeilen schrieb, musste ich mir dieselbe Frage stellen.

Wir sind ausgezogen, um Nahrung zu suchen.

Ich bete darum, dass der Fluss uns auch wieder zurückkehren lässt.`
},
{
 id: 6, title: "3. Januar 1542: Der Hunger", date: "3. Januar im Jahre des Herrn 1542 – Flussabwärts", location: "Flussabwärts",
 content: `Der Hunger ist schlimmer geworden.

Seit Tagen finden wir kaum etwas Essbares. Manche Männer können sich nur noch mit Mühe auf den Beinen halten.

Heute sah ich etwas, das ich wohl bis an mein Lebensende nicht vergessen werde.

Die Männer begannen, Lederriemen von unserer Ausrüstung abzuschneiden. Andere nahmen ihre Schuhe auseinander.

Das Leder wurde in Wasser gekocht, damit es weich genug wurde, um es kauen zu können.

Schließlich wurden sogar Stücke der Schuhsohlen in den Topf gelegt.

Ich sah einen Soldaten lange auf einem solchen Stück Leder kauen. Seine Lippen waren wund, doch er gab es nicht aus der Hand.

Noch vor einem Jahr hätten wir darüber gesprochen, wie viel Gold wir aus diesen Ländern mitnehmen könnten.

Heute würde jeder von uns sein Gold gegen einen Laib Brot eintauschen.

Am Abend versammelte ich die Männer zum Gebet. Manche waren zu schwach, um aufzustehen.

Ich fragte mich, ob dies Gottes Prüfung unserer Habgier sei.

Wir suchten El Dorado.

Nun suchen wir nur noch Nahrung.

Domine, miserere nobis.
Herr, erbarme dich unser.`
},
{
 id: 7, title: "12. Februar 1542: Aparia", date: "12. Februar im Jahre des Herrn 1542 – Aparia", location: "Aparia",
 content: `Gott hat unsere Gebete erhört.

Nach den schlimmsten Tagen unserer Reise haben wir endlich wieder ein bewohntes Gebiet erreicht, in dem wir Nahrung erhalten konnten.

Nie zuvor habe ich Männer mit solcher Freude essen sehen.

Was früher selbstverständlich erschien, kommt uns nun wie ein Geschenk des Himmels vor. Einige dankten Gott noch während des Essens. Andere waren so ausgehungert, dass sie kaum warten konnten.

Doch unsere Rettung brachte zugleich eine schreckliche Erkenntnis.

Wir haben uns zu weit von Don Gonzalo entfernt.

Die Strömung hat uns über eine gewaltige Strecke flussabwärts getragen. Eine Rückkehr mit unserem Schiff gegen dieses Wasser erscheint kaum möglich.

Heute wurde lange darüber beraten.

Orellana erklärte, dass wir weiter dem Fluss folgen müssten. Vielleicht führt er uns irgendwann zum Meer.

Dieser Gedanke erschreckte viele.

Niemand weiß, wie weit dieses Meer entfernt ist.

Ich dachte heute an unsere ursprüngliche Aufgabe.

Wir sollten Nahrung finden und zurückkehren.

Nun wissen wir nicht einmal mehr, ob wir Don Gonzalo jemals wiedersehen werden.

Unsere Suche hat sich verändert.

Wir suchen nicht länger El Dorado.

Wir suchen einen Weg nach Hause.`
},
{
 id: 8, title: "9. April 1542: Weiterfahrt aus Aparia", date: "9. April im Jahre des Herrn 1542 – Gebiet von Aparia", location: "Gebiet von Aparia",
 content: `Viele Wochen haben wir in diesem Gebiet verbracht.

Unsere Männer haben ihre Kräfte teilweise zurückgewonnen. Noch wichtiger aber ist, dass wir ein weiteres Schiff bauen konnten.

Mit einfachsten Werkzeugen wurde Holz geschlagen und bearbeitet. Nägel und andere Metallteile sind kostbar geworden. Alles, was noch verwendet werden kann, wird aufgehoben.

Nun besitzen wir zwei Schiffe.

Heute wurden die letzten Vorbereitungen für unsere Weiterfahrt getroffen.

Ich stand lange am Ufer und betrachtete den Strom.

Er scheint kein Ende zu besitzen.

Immer neue Flüsse münden in ihn. Mit jedem Tag wird das Wasser breiter.

Die Menschen, denen wir begegnen, berichten von weiteren Siedlungen flussabwärts. Wir wissen nicht, was uns dort erwartet.

Auch über Gold wird noch gesprochen.

Doch es klingt anders als früher.

In Quito war Gold ein Versprechen.

Hier ist es nur noch eine Erinnerung daran, weshalb wir überhaupt in diese Lage geraten sind.

Morgen werden wir weiterfahren.

Nicht zurück nach Westen.

Weiter nach Osten – dem unbekannten Ende dieses Flusses entgegen.`
},
{
 id: 9, title: "12. Mai 1542: Omagua und die großen Siedlungen", date: "12. Mai im Jahre des Herrn 1542 – Im Gebiet von Omagua", location: "Im Gebiet von Omagua",
 content: `Seit Wochen folgen wir dem großen Strom.

Was wir an seinen Ufern sehen, widerspricht vielem, was einige Männer in Quito über dieses Land glaubten.

Es ist nicht leer.

Immer wieder erscheinen Siedlungen am Ufer. Wir sehen Häuser, Felder und zahlreiche Kanus auf dem Wasser. Manche Orte ziehen sich über große Strecken entlang des Flusses.

Hier leben Menschen, deren Familien dieses Land vermutlich seit Generationen kennen.

Unsere Begegnungen verlaufen sehr unterschiedlich.

Mancherorts erhalten wir Nahrung. An anderen Stellen fliehen die Bewohner vor unserer Ankunft. Wieder andernorts begegnen sie uns mit Waffen.

Auch unsere Männer greifen zu den Waffen.

Ich habe Verwundete versorgt und Gebete für Tote gesprochen.

Je länger diese Reise dauert, desto schwerer fällt es mir, in ihr noch jene fromme Unternehmung zu erkennen, als die manche sie bei unserem Aufbruch bezeichneten.

Wir nennen diese Länder unbekannt.

Doch sie sind nur uns unbekannt.

Für die Menschen, die hier leben, sind diese Flüsse, Wälder und Dörfer ihre Heimat.

Vielleicht sollten wir weniger darüber nachdenken, was wir hier finden können.

Und mehr darüber, was unsere Ankunft für jene bedeutet, die bereits hier sind.`
},
{
 id: 10, title: "24. Juni 1542: Die „Amazonen“", date: "24. Juni im Jahre des Herrn 1542 – Am großen Strom", location: "Am großen Strom",
 content: `Heute kam es erneut zu einem schweren Kampf.

Vom Ufer wurden unsere Männer angegriffen. Pfeile flogen auf die Schiffe, und überall herrschte Geschrei.

Während des Kampfes behaupteten mehrere unserer Männer, unter den Gegnern seien auch Frauen gewesen, die mit Waffen kämpften.

Noch am selben Abend verbreitete sich die Geschichte im ganzen Lager.

Einige verglichen diese Frauen mit den Amazonen, den sagenhaften Kriegerinnen, von denen die alten Griechen geschrieben haben.

Andere erzählten bereits, irgendwo im Landesinneren müsse ein ganzes Reich solcher Frauen existieren.

Ich hörte schweigend zu.

Denn plötzlich erinnerte mich alles an El Dorado.

Auch dort begann es mit einzelnen Berichten.

Dann wurde die Geschichte weitererzählt.

Mit jedem Erzähler wurde sie größer.

Ich weiß nicht, was heute wirklich geschehen ist. Inmitten des Kampfes konnte ich selbst nicht erkennen, wer am Ufer eine Waffe trug.

Darum schreibe ich nur nieder, was ich mit Gewissheit sagen kann:

Einige unserer Männer glauben, kämpfende Frauen gesehen zu haben.

Was aus dieser Geschichte werden wird, vermag ich nicht zu sagen.

Doch ich habe auf dieser Reise gelernt, wie schnell aus einer Beobachtung eine Legende werden kann.`
},
{
 id: 11, title: "18. August 1542: Marajó und die Mündung", date: "18. August im Jahre des Herrn 1542 – Nahe Marajó", location: "Nahe Marajó",
 content: `Der Strom hat sich verändert.

Seit Tagen wird er immer breiter. Das gegenüberliegende Ufer ist stellenweise kaum noch zu erkennen.

Das Wasser steigt und fällt auf eine Weise, die wir weiter im Landesinneren nicht beobachtet haben.

Das Meer muss nahe sein.

Unsere Schiffe sind von der langen Fahrt gezeichnet. Immer wieder mussten sie ausgebessert werden. Auch wir Männer sehen kaum besser aus.

Unsere Kleidung ist zerrissen. Viele sind krank oder verletzt.

Doch heute herrscht eine Hoffnung unter uns, wie ich sie seit Monaten nicht mehr erlebt habe.

Wir könnten es tatsächlich schaffen.

Wir haben diesen gewaltigen Strom über viele Monate nach Osten verfolgt.

Ich denke an Quito.

An die Anden.

An unsere Pferde.

An den Hunger.

An Männer, die gekochtes Leder und Schuhsohlen aßen.

An die vielen Siedlungen entlang des Flusses.

Und nun liegt möglicherweise der Atlantik vor uns.

Wir haben El Dorado nicht gefunden.

Doch wir haben einen Strom durchfahren, dessen Größe keiner von uns beim Aufbruch begriffen hatte.

Vielleicht wird diese Reise eines Tages wegen dieses Flusses in Erinnerung bleiben – und nicht wegen des Goldes, das wir niemals fanden.

Deo gratias.

Gott sei Dank.`
},
{
 id: 12, title: "11. September 1542: Ende der Reise", date: "11. September im Jahre des Herrn 1542", location: "",
 content: `Heute schreibe ich vielleicht zum letzten Mal in dieses Buch.

Wir haben wieder Gebiete erreicht, in denen Spanier leben.

Unsere lange Reise auf dem großen Strom liegt hinter uns.

Ich ging heute zur Kirche.

Als ich vor dem Altar kniete, erinnerte ich mich an den Mann, der Quito vor mehr als einem Jahr verlassen hatte.

Er glaubte, unsere Reise werde uns zu Reichtümern führen.

Er hörte Geschichten über Zimt, Gold und El Dorado und wollte wissen, was sich hinter ihnen verbarg.

Heute weiß ich mehr.

Ich habe gesehen, wie Männer ihre Pferde schlachteten, um nicht zu verhungern.

Ich habe Männer gesehen, die Leder, Riemen und ihre eigenen Schuhsohlen kochten.

Ich habe gesehen, wie aus Gerüchten vermeintliche Gewissheiten wurden.

Und ich habe Länder gesehen, die wir „unbekannt“ nannten, obwohl dort unzählige Menschen lebten.

Wir fanden kein goldenes Reich.

Wir fanden keinen Herrscher, dessen Städte aus Gold bestanden.

Doch wir folgten einem gewaltigen Strom vom Inneren des Landes bis zum Meer.

Vielleicht werden nach uns weitere Männer El Dorado suchen.

Vielleicht werden neue Geschichten entstehen und sie erneut nach Osten locken.

Sollte jemand eines Tages diese Aufzeichnungen lesen, möge er deshalb eines nicht vergessen:

Zwischen dem, was ein Mensch unbedingt finden möchte, und dem, was wirklich vor ihm liegt, kann ein weiter Weg liegen.

Laus Deo.

Fray Mateo de Ávila
11. September 1542`
},
];

