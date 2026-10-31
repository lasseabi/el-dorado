// Lasse Hammann · El Dorado
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "El Dorado · Das Expeditionstagebuch",
  description: "Die Aufzeichnungen des Mateo de Ávila. Ein interaktives Expeditionstagebuch aus den Jahren 1541–1542.",
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "/el-dorado") + "/favicon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="de"><body>{children}</body></html>;
}


