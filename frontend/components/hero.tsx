// components/sections/hero.tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function HeroSection() {
  return (
    <section className="relative w-full max-w-5xl mx-auto pt-20 pb-16 px-4 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-4">
        Find Your Perfect Dream Home
      </h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
        Discover premium listings in your favorite neighborhoods with real-time market valuations.
      </p>

      {/* Search Widget Container */}
      <Tabs defaultValue="buy" className="w-full max-w-3xl mx-auto">
        <TabsList className="grid grid-cols-3 w-[300px] mb-2">
          <TabsTrigger value="buy">Buy</TabsTrigger>
          <TabsTrigger value="rent">Rent</TabsTrigger>
          <TabsTrigger value="sell">Sell</TabsTrigger>
        </TabsList>
        
        <TabsContent value="buy">
          <Card className="shadow-lg border-muted">
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-muted-foreground">Location</label>
                <Input placeholder="City, Zip, or Neighborhood" />
              </div>
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-muted-foreground">Property Type</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold text-muted-foreground">Max Budget</label>
                <Input type="number" placeholder="$500,000" />
              </div>
              <Button className="w-full bg-primary font-medium">
                Search Properties
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </section>
  )
}

export default HeroSection;