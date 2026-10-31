// Lasse Hammann · El Dorado
import { notFound } from "next/navigation";
import { JournalPage } from "@/components/journal";
import { journalEntries } from "@/lib/journal-data";
export const dynamicParams = false;
export function generateStaticParams(){return journalEntries.map(entry=>({id:String(entry.id)}));}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = journalEntries.find(entry => String(entry.id) === id);
  return { title: entry ? `${entry.title} · El Dorado` : "Blatt nicht gefunden · El Dorado" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = journalEntries.find(entry => String(entry.id) === id);
  if (!entry) notFound();
  return <JournalPage entry={entry} />;
}


