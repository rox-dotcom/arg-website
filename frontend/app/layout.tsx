import "./globals.css";
import AgencyHeroSection from "@/components/shadcn-space/blocks/hero-01";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body >

        <AgencyHeroSection />
        
        
      </body>
    </html>
  )
}