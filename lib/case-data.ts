// Lasse Hammann · Evidence comes from the unchanged journal data.
import { journalEntries } from "./journal-data";
export const evidence = (page: number, text: string) => {
  if (!journalEntries[page-1]?.content.includes(text)) throw new Error(`Beleg fehlt auf Blatt ${page}`);
  return { page, text };
};
export const events = [
  { id: "quito", label: "Aufbruch aus Quito", page: 1, detail: "Hoffnung auf Gold und Zimt." },
  { id: "barco", label: "Hunger in El Barco", page: 4, detail: "Ein Pferd wird geschlachtet. Ein Schiff entsteht." },
  { id: "parting", label: "Trennung von Pizarro", page: 5, detail: "Orellanas Gruppe fährt voraus, um Nahrung zu suchen." },
  { id: "aparia", label: "Die Entscheidung in Aparia", page: 7, detail: "Eine Rückkehr gegen den Strom scheint kaum möglich." },
  { id: "sea", label: "Nahe Marajó", page: 11, detail: "Die Hoffnung, das Meer zu erreichen, wächst." },
];
export const initialOrder = ["aparia", "quito", "sea", "parting", "barco"];
export const questions = [
  { claim: "Die Gewissheit über El Dorado beruht auf einer unsicheren Quelle.", note: "Eine Behauptung wird nicht verlässlicher, nur weil jemand überzeugt klingt.", correct: 2,
    choices: [evidence(1,"Heute beginnt unsere Reise."),evidence(3,"Unsere Vorräte werden währenddessen geringer."),evidence(2,"Ich fragte ihn, von wem er dies erfahren habe.\n\nEr wusste es nicht mehr.")] },
  { claim: "Das bereiste Land ist bewohnt – nicht menschenleer.", note: "Mateo unterscheidet zwischen einem unbekannten Land und einem Land, das nur den Reisenden unbekannt ist.", correct: 0,
    choices: [evidence(9,"Wir sehen Häuser, Felder und zahlreiche Kanus auf dem Wasser."),evidence(8,"Nun besitzen wir zwei Schiffe."),evidence(11,"Das Meer muss nahe sein.")] },
  { claim: "Mateo kann den Bericht über kämpfende Frauen nicht selbst bestätigen.", note: "Hier wird die Grenze der eigenen Wahrnehmung ausdrücklich benannt. Der Bericht ist kein Beweis für ein sagenhaftes Reich.", correct: 1,
    choices: [evidence(10,"Heute kam es erneut zu einem schweren Kampf."),evidence(10,"Inmitten des Kampfes konnte ich selbst nicht erkennen, wer am Ufer eine Waffe trug."),evidence(1,"Was mag hinter diesen gewaltigen Bergen liegen?")] },
];
export const turningPoints = [
  {page:3,title:"Das Versprechen wandert weiter",quote:evidence(3,"Wenn wir das nicht finden, was uns versprochen wurde, verschwindet die Geschichte nicht. Sie wandert nur weiter."),hint:"Das zeigt wachsenden Zweifel. Suche noch nach einer ausdrücklichen Änderung des Reiseziels."},
  {page:7,title:"Ein Weg nach Hause",quote:evidence(7,"Wir suchen nicht länger El Dorado.\n\nWir suchen einen Weg nach Hause."),hint:""},
  {page:11,title:"Das Meer ist nah",quote:evidence(11,"Das Meer muss nahe sein."),hint:"Hier wird das neue Ziel greifbar. Die bewusste Entscheidung dafür fällt bereits früher."},
];
export const findings = [
  {title:"Aus einer Suche wird eine Flussreise",text:"Aufbruch, Hunger, Trennung, Weiterfahrt, Mündung: Die Ereignisse erklären, wie sich die Reise verändert.",quote:evidence(5,"Unser Auftrag ist aus der Not geboren: Wir müssen Nahrung finden.")},
  {title:"Beobachtung ist nicht gleich Gerücht",text:"Unsichere Quellen und begrenzte Wahrnehmung verlangen Vorsicht. Das Tagebuch beschreibt zugleich zahlreiche bewohnte Orte.",quote:evidence(9,"Wir nennen diese Länder unbekannt.\n\nDoch sie sind nur uns unbekannt.")},
  {title:"Die Suche nach einem Weg nach Hause",text:"Hunger und die kaum mögliche Rückkehr gegen die Strömung verändern das Ziel. In Aparia wird diese Wendung ausdrücklich benannt.",quote:turningPoints[1].quote},
];
