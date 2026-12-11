type Artwork = {
  path: string
  width: number
  height: number
  alt: string
  placeholder: boolean
}

export const artwork = {
  frankie: { path: 'assets/placeholders/frankie.svg', width: 144, height: 104, alt: 'Pixel-art desktop computer with a terminal prompt on its monitor', placeholder: true },
  pawtel: { path: 'assets/placeholders/pawtel.svg', width: 160, height: 64, alt: 'Pixel illustration of a pet boarding house and paw print', placeholder: true },
  rostaroo: { path: 'assets/placeholders/rostaroo.svg', width: 160, height: 64, alt: 'Pixel illustration of a calendar with highlighted shifts', placeholder: true },
  anivue: { path: 'assets/placeholders/anivue.svg', width: 160, height: 64, alt: 'Pixel illustration of a catalogue screen and search lens', placeholder: true },
  gymquest: { path: 'assets/placeholders/gymquest.svg', width: 160, height: 64, alt: 'Pixel illustration of a barbell and progress bars', placeholder: true },
  portrait: { path: 'assets/characters/victor-portrait.png', width: 1024, height: 1024, alt: 'Pixel-art portrait with curly brown hair and a silver necklace', placeholder: false },
  fullBody: { path: 'assets/characters/victor-full-body.png', width: 704, height: 1408, alt: 'Full-body pixel art in a black T-shirt, jeans and trainers', placeholder: false },
  oona: { path: 'assets/characters/oona.png', width: 1024, height: 1024, alt: 'Pixel-art portrait of a blue-eyed Ragdoll with cream fur', placeholder: false },
} satisfies Record<string, Artwork>

export const publicAssetUrl = (path: string) => import.meta.env.BASE_URL + path

export const portfolioPdfUrl = publicAssetUrl('downloads/victor-godoy-portfolio.pdf')
