import { MenuProvider } from "@/lib/context/MenuContext"
import Header from "@/components/layout/Header"
import { Analytics } from "@vercel/analytics/next"
import Footer from "@/components/layout/Footer"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MenuProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      {/* Vercel Web Analytics : ici plutôt que dans le layout racine, pour ne
          pas compter les visites du Studio Sanity (/studio). */}
      <Analytics />
    </MenuProvider>
  )
}
