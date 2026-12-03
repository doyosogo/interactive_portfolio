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
  portrait: { path: 'assets/placeholders/victor-portrait.svg', width: 128, height: 128, alt: 'Provisional pixel-art head and shoulders', placeholder: true },
  fullBody: { path: 'assets/placeholders/victor-full-body.svg', width: 96, height: 160, alt: 'Provisional full-body pixel-art character', placeholder: true },
  oona: { path: 'assets/placeholders/oona.svg', width: 48, height: 48, alt: 'Provisional pixel-art Ragdoll cat sitting with her tail raised', placeholder: true },
} satisfies Record<string, Artwork>

export const publicAssetUrl = (path: string) => import.meta.env.BASE_URL + path

export const portfolioPdfUrl = publicAssetUrl('downloads/victor-godoy-portfolio.pdf')
