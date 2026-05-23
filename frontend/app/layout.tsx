import "./globals.css";
import HeroSection from "@/components/shadcn-space/blocks/hero-01/hero";
import Header from "@/components/shadcn-space/blocks/hero-01/header";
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