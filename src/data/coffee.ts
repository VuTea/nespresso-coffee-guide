export interface CoffeePod {
  name: string
  intensity?: number
  category: "Nespresso Core & Master Origins" | "Starbucks by Nespresso" | "Major Brand & Designer Collaborations" | "Seasonal, Iced & Limited Editions"
  cupSize: "Ristretto" | "Espresso" | "Double Espresso" | "Gran Lungo" | "Mug / Coffee" | "Cold Brew" | "Carafe / Alto"
  cupVolumeMl: string
  notes?: string
}

export interface CupSizeGroup {
  name: string
  volumeMl: string
  pods: CoffeePod[]
}

export const CUP_SIZES = [
  { name: "Ristretto", volumeMl: "25 ml" },
  { name: "Espresso", volumeMl: "40 ml" },
  { name: "Double Espresso", volumeMl: "80 ml" },
  { name: "Gran Lungo", volumeMl: "150 ml" },
  { name: "Mug / Coffee", volumeMl: "230 ml" },
  { name: "Cold Brew", volumeMl: "355 ml" },
  { name: "Carafe / Alto", volumeMl: "535 ml / 414 ml" },
] as const

export const CATEGORIES = [
  "Nespresso Core & Master Origins",
  "Starbucks by Nespresso",
  "Major Brand & Designer Collaborations",
  "Seasonal, Iced & Limited Editions",
] as const

// All coffee pod data parsed from the Nespresso Coffee Excel spreadsheet
const coffeeRawData: CoffeePod[] = [
  // ── Ristretto (25 ml) ──
  { name: "Ristretto Classico", intensity: 10, category: "Nespresso Core & Master Origins", cupSize: "Ristretto", cupVolumeMl: "25 ml" },
  { name: "Ristretto Intenso", intensity: 10, category: "Nespresso Core & Master Origins", cupSize: "Ristretto", cupVolumeMl: "25 ml" },
  { name: "Rotating short-pour seasonal releases", category: "Seasonal, Iced & Limited Editions", cupSize: "Ristretto", cupVolumeMl: "25 ml", notes: "Rotating seasonal selection" },

  // ── Espresso (40 ml) ──
  { name: "Diavolitto", intensity: 11, category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Il Caffè", intensity: 11, category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Altissio", intensity: 9, category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Orafio", intensity: 6, category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Voltesso", intensity: 4, category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Altissio Decaffeinato", intensity: 9, category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml", notes: "Decaf" },
  { name: "Peru Organic", category: "Nespresso Core & Master Origins", cupSize: "Espresso", cupVolumeMl: "40 ml", notes: "Master Origin" },
  { name: "Espresso Roast", intensity: 8, category: "Starbucks by Nespresso", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Blonde Espresso Roast", intensity: 5, category: "Starbucks by Nespresso", cupSize: "Espresso", cupVolumeMl: "40 ml" },
  { name: "Decaf Espresso Roast", intensity: 8, category: "Starbucks by Nespresso", cupSize: "Espresso", cupVolumeMl: "40 ml", notes: "Decaf" },
  { name: "Bianco Piccolo", category: "Major Brand & Designer Collaborations", cupSize: "Espresso", cupVolumeMl: "40 ml", notes: "Barista Creations · Crafted for milk" },
  { name: "Festive Atelier Espresso specials", category: "Seasonal, Iced & Limited Editions", cupSize: "Espresso", cupVolumeMl: "40 ml", notes: "Seasonal" },

  // ── Double Espresso (80 ml) ──
  { name: "Double Espresso Scuro", intensity: 11, category: "Nespresso Core & Master Origins", cupSize: "Double Espresso", cupVolumeMl: "80 ml" },
  { name: "Double Espresso Chiaro", intensity: 8, category: "Nespresso Core & Master Origins", cupSize: "Double Espresso", cupVolumeMl: "80 ml" },
  { name: "Double Espresso Dolce", intensity: 5, category: "Nespresso Core & Master Origins", cupSize: "Double Espresso", cupVolumeMl: "80 ml" },
  { name: "Bianco Doppio", category: "Nespresso Core & Master Origins", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Sweet & milky" },
  { name: "Decaf Double Espresso Chiaro", intensity: 8, category: "Nespresso Core & Master Origins", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Decaf" },
  { name: "Iced Double Espresso Vanilla", category: "Starbucks by Nespresso", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Iced" },
  { name: "Iced Double Espresso Caramel", category: "Starbucks by Nespresso", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Iced" },
  { name: "Iced Double Espresso Blonde", category: "Starbucks by Nespresso", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Iced" },
  { name: "Oatly Barista Edition", category: "Major Brand & Designer Collaborations", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Engineered for oat milk" },
  { name: "Samra Origins: Togetherness Blend", category: "Major Brand & Designer Collaborations", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "by The Weeknd" },
  { name: "Pierre Hermé: Infiniment Double Espresso", category: "Major Brand & Designer Collaborations", cupSize: "Double Espresso", cupVolumeMl: "80 ml" },
  { name: "Yuzu Vanilla Over Ice", category: "Seasonal, Iced & Limited Editions", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Summer 2026" },
  { name: "Ice Leggero", category: "Seasonal, Iced & Limited Editions", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Barista Creations · Iced" },
  { name: "Cafecito de Puerto Rico", category: "Seasonal, Iced & Limited Editions", cupSize: "Double Espresso", cupVolumeMl: "80 ml", notes: "Limited Edition" },

  // ── Gran Lungo (150 ml) ──
  { name: "Fortado", intensity: 8, category: "Nespresso Core & Master Origins", cupSize: "Gran Lungo", cupVolumeMl: "150 ml" },
  { name: "Costa Rica", category: "Nespresso Core & Master Origins", cupSize: "Gran Lungo", cupVolumeMl: "150 ml", notes: "Master Origin" },
  { name: "Arondio", intensity: 6, category: "Nespresso Core & Master Origins", cupSize: "Gran Lungo", cupVolumeMl: "150 ml" },
  { name: "Ethiopia", category: "Nespresso Core & Master Origins", cupSize: "Gran Lungo", cupVolumeMl: "150 ml", notes: "Master Origin" },
  { name: "Inizio", intensity: 4, category: "Nespresso Core & Master Origins", cupSize: "Gran Lungo", cupVolumeMl: "150 ml" },
  { name: "Fortado Decaffeinato", intensity: 8, category: "Nespresso Core & Master Origins", cupSize: "Gran Lungo", cupVolumeMl: "150 ml", notes: "Decaf" },
  { name: "Jamaica Blue Mountain / Hawaii Kona", category: "Seasonal, Iced & Limited Editions", cupSize: "Gran Lungo", cupVolumeMl: "150 ml", notes: "Special Reserve" },

  // ── Mug / Coffee (230 ml) ──
  { name: "Intenso", intensity: 9, category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Stormio", intensity: 8, category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Odacio", intensity: 7, category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Melozio", intensity: 6, category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Colombia", category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Master Origin" },
  { name: "Mexico", category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Master Origin" },
  { name: "El Salvador", category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Master Origin" },
  { name: "Solelio", intensity: 2, category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Bianco Forte", category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "For milk" },
  { name: "Half Caffeinato", category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Half caffeine" },
  { name: "Melozio Decaffeinato", intensity: 6, category: "Nespresso Core & Master Origins", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Decaf" },
  { name: "Caffè Verona", intensity: 8, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Dark roast" },
  { name: "Sumatra", intensity: 9, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Dark roast" },
  { name: "Pike Place Roast", intensity: 6, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Medium roast" },
  { name: "House Blend", intensity: 7, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Medium roast" },
  { name: "Single-Origin Colombia", intensity: 6, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Breakfast Blend", intensity: 5, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml" },
  { name: "Veranda Blend", intensity: 3, category: "Starbucks by Nespresso", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Blonde roast" },
  { name: "Blue Bottle: NOLA Style Blend", category: "Major Brand & Designer Collaborations", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Permanent · Chicory flavour" },
  { name: "Blue Bottle: Bold Blend", category: "Major Brand & Designer Collaborations", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Dark, malty roast" },
  { name: "Samra Origins: Tanzania Single-Origin", category: "Major Brand & Designer Collaborations", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "by The Weeknd" },
  { name: "Pierre Hermé: Infiniment Gourmand", category: "Major Brand & Designer Collaborations", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Hazelnut" },
  { name: "Pierre Hermé: Infiniment Fruité", category: "Major Brand & Designer Collaborations", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Raspberry" },
  { name: "Pistachio Vanilla Over Ice", category: "Seasonal, Iced & Limited Editions", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Summer 2026" },
  { name: "Coconut Vanilla Over Ice", category: "Seasonal, Iced & Limited Editions", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Summer 2026" },
  { name: "White Chocolate & Strawberry", category: "Seasonal, Iced & Limited Editions", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Limited Edition" },
  { name: "Ice Forte", category: "Seasonal, Iced & Limited Editions", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Barista Creations · Iced" },
  { name: "Melozio Go", category: "Seasonal, Iced & Limited Editions", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Boost Range · +20% caffeine" },
  { name: "Pumpkin Spice / Gingerbread / Peppermint Bark", category: "Seasonal, Iced & Limited Editions", cupSize: "Mug / Coffee", cupVolumeMl: "230 ml", notes: "Holiday" },

  // ── Cold Brew (355 ml) ──
  { name: "Cold Brew Style Intense", intensity: 9, category: "Nespresso Core & Master Origins", cupSize: "Cold Brew", cupVolumeMl: "355 ml" },
  { name: "Oversized summer iced capsules", category: "Seasonal, Iced & Limited Editions", cupSize: "Cold Brew", cupVolumeMl: "355 ml", notes: "Seasonal" },

  // ── Carafe / Alto (535 ml / 414 ml) ──
  { name: "Carafe Pour-Over Style", category: "Nespresso Core & Master Origins", cupSize: "Carafe / Alto", cupVolumeMl: "535 ml / 414 ml" },
  { name: "Alto Ambrato", category: "Nespresso Core & Master Origins", cupSize: "Carafe / Alto", cupVolumeMl: "535 ml / 414 ml" },
  { name: "Alto Onoratio", category: "Nespresso Core & Master Origins", cupSize: "Carafe / Alto", cupVolumeMl: "535 ml / 414 ml" },
  { name: "Exclusive gifting/host collection carafes", category: "Seasonal, Iced & Limited Editions", cupSize: "Carafe / Alto", cupVolumeMl: "535 ml / 414 ml", notes: "Next/Pop/Creatista machines only" },
]

// Group pods by cup size
export function getCoffeeByCupSize(): CupSizeGroup[] {
  return CUP_SIZES.map((cup) => ({
    ...cup,
    pods: coffeeRawData.filter((pod) => pod.cupSize === cup.name),
  }))
}

export { coffeeRawData }
