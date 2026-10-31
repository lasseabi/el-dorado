// Lasse Hammann · El Dorado
import Link from "next/link";
export default function NotFound() {
  return <main className="app-shell"><article className="missing-page"><span className="eyebrow">El Dorado · 1541–1542</span><h1>Dieses Blatt fehlt.</h1><p>Das Tagebuch enthält zwölf Blätter.</p><Link className="button primary" href="/">Zurück zur Expeditionskarte</Link></article></main>;
}

