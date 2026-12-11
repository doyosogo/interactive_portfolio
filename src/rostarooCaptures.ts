export type Screenshot = {
  path: string
  width: number
  height: number
  alt: string
  caption: string
}

export type GalleryDevice = 'Desktop' | 'Mobile'

const assetDirectory = 'assets/projects/rostaroo'
export const rostarooLogo = { path: `${assetDirectory}/rostaroo_logo.png`, width: 1264, height: 1264 }

function capture(device: GalleryDevice, file: string, caption: string, alt: string, desktopHeight = 1100): Screenshot {
  return {
    path: `${assetDirectory}/${device.toLowerCase()}/${file}.webp`,
    width: device === 'Desktop' ? 1586 : 390,
    height: device === 'Desktop' ? desktopHeight : 844,
    caption,
    alt,
  }
}

const desktop = [
  capture('Desktop', 'manager-dashboard', 'Manager dashboard', 'Banksia Café manager dashboard with team shortcuts and published roster counts'),
  capture('Desktop', 'weekly-roster', 'Weekly roster', 'Staff assignments arranged in a grid by employee and day'),
  capture('Desktop', 'my-shifts', 'My Shifts', 'Employee rota with upcoming shift and assignments for the week'),
  capture('Desktop', 'landing', 'Landing page', 'Rostaroo welcome page introducing the staff scheduling workspace'),
  capture('Desktop', 'team-management', 'Team management', 'Staff directory and invitation controls for Banksia Café'),
  capture('Desktop', 'team-availability', 'Team availability', 'Availability overview across staff and days of the week'),
  capture('Desktop', 'time-off-management', 'Time-off management', 'Manager workspace for reviewing staff time-off requests'),
  capture('Desktop', 'shift-change-review', 'Shift-change review', 'Manager review showing the proposed change to published assignments'),
  capture('Desktop', 'cover-and-swaps', 'Cover and swaps', 'Employee workspace for proposing changes and tracking requests', 1550),
  capture('Desktop', 'login', 'Sign in', 'Sign-in page with email and password fields'),
  capture('Desktop', 'my-availability', 'My availability', 'Employee editor for recurring weekly availability', 1290),
  capture('Desktop', 'my-time-off', 'My time off', 'Employee time-off request form and request history'),
  capture('Desktop', 'shift-change-management', 'Shift-change management', 'Manager queue for shift-change requests and their status'),
]

export const rostarooPreview = desktop[0]
export const rostarooMobilePreview = capture('Mobile', 'manager-dashboard', 'Manager dashboard', 'Manager summary cards above the mobile navigation bar')

export const rostarooGallery = {
  Desktop: { images: desktop, featured: 9 },
  Mobile: {
    featured: 7,
    images: [
      capture('Mobile', 'my-shifts', 'My Shifts', 'Mobile rota with the featured upcoming shift and weekday list'),
      capture('Mobile', 'weekly-roster', 'Weekly roster', 'Mobile manager roster with day selection and staff assignments'),
      rostarooMobilePreview,
      capture('Mobile', 'my-availability', 'My availability', 'Mobile editor with recurring availability grouped by day'),
      capture('Mobile', 'my-time-off', 'My time off', 'Mobile employee form for requesting a date range off'),
      capture('Mobile', 'cover-and-swaps', 'Cover and swaps', 'Mobile employee workspace for shift-change requests'),
      capture('Mobile', 'shift-change-review', 'Shift-change review', 'Mobile manager view of the details and decision for a shift change'),
      capture('Mobile', 'calendar', 'Calendar', 'Employee calendar with the selected week and scheduled days'),
      capture('Mobile', 'employee-dashboard', 'Employee dashboard', 'Employee home showing the next shift and workspace shortcuts'),
      capture('Mobile', 'landing', 'Landing page', 'Rostaroo welcome page in a narrow single-column layout'),
      capture('Mobile', 'login', 'Sign in', 'Mobile sign-in form with email and password fields'),
      capture('Mobile', 'manager-menu', 'Manager menu', 'Expanded mobile menu with additional manager destinations'),
    ],
  },
} satisfies Record<GalleryDevice, { images: Screenshot[]; featured: number }>
