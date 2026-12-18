import { brisky } from '@/content/brisky'
import { dbhost } from '@/content/dbhost'

export type Product = {
  slug: string
  name: string
  url: string
  group: 'Mac apps' | 'Web apps' | 'Developer tools'
  summary: string
  purpose: string
  detail: string
  price?: string
  action?: string
  download?: string
  platform?: string
  spec?: [string, string]
  images?: [string, string][]
  demo?: [file: string, description: string]
  note?: string
  tagline?: string
  applicationCategory?: string
  toolsIntro?: string
  packages?: { title: string; description: string; url: string }[]
  links?: {
    label: string
    url: string
  }[]
}

const macApps: Product[] = [
  {
    ...brisky,
    group: 'Mac apps',
    applicationCategory: 'UtilitiesApplication',
    platform: 'macOS 26+',
    spec: ['Processor', 'Apple silicon'],
    download: 'https://brisky.sh/download',
    purpose:
      'An app icon tells me which app is open. When I have three windows from the same app, I want to see which one I’m switching to. I built Brisky to put those windows behind the shortcut I already use.',
    detail:
      'I built Brisky in SwiftUI and AppKit. Compact Row and Grid keep the switcher small. In Focus and Gallery, you can arrange folders, browser tabs and music controls alongside your windows.',
    images: [
      ['focus.jpg', 'Focus with the app switcher surrounded by widgets'],
      ['gallery.jpg', 'Gallery with individual window previews and folder shortcuts'],
      ['grid.jpg', 'Grid with Safari selected'],
      ['row.jpg', 'Compact Row with running apps'],
    ],
    demo: ['gallery-demo.mp4', 'Moving Files and Folders beside Browser Tabs in Gallery'],
  },
  {
    slug: 'framesnapper',
    name: 'FrameSnapper',
    group: 'Mac apps',
    url: 'https://framesnapper.app',
    summary: 'Export full-resolution stills from video on your Mac.',
    price: '$2.99 one-time',
    platform: 'macOS 13+',
    spec: ['Output', 'PNG, JPEG'],
    download: 'https://apps.apple.com/app/id6786803638',
    action: 'View on the Mac App Store',
    purpose:
      'Getting a still from a video usually means pausing, hiding the controls and taking a screenshot. I built FrameSnapper to pull the original frames straight from the file.',
    detail:
      'FrameSnapper processes two videos at a time on your Mac. You can export every frame or pick an interval. It writes PNG or JPEG files at the original video resolution next to the source footage.',
    images: [
      ['progress.png', 'Exporting two videos'],
      ['idle.png', 'Adding footage'],
      ['done.png', 'Completed exports'],
    ],
  },
  {
    slug: 'station',
    name: 'Station',
    group: 'Mac apps',
    url: 'https://usestation.app',
    summary: 'Manage local servers, ports and Docker from one Mac app.',
    price: '$19.99 one-time',
    platform: 'macOS 14+',
    spec: ['Trial', '7 days'],
    download: 'https://usestation.app/download/latest',
    purpose:
      'When a development server says a port is taken, the next question is which project is using it. I built Station to put that answer next to the controls for each service.',
    detail:
      'Station shows the process ID, command and working directory behind a port. A dependency map connects the services in a project, with logs and terminals close at hand.',
    images: [
      ['01.webp', 'Local services'],
      ['02.webp', 'Port inspection'],
      ['07.webp', 'Service dependencies'],
    ],
  },
  {
    slug: 'refetch',
    name: 'Refetch',
    group: 'Mac apps',
    url: 'https://refetch.sh',
    summary: 'Keep the snippets, links and files you want to use again.',
    price: '$19 one-time',
    platform: 'macOS 26.4+',
    spec: ['Trial', '14 days'],
    download: 'https://refetch.sh/download',
    purpose:
      'A command, a link to the docs and a code sample often belong together. I built Refetch to keep those pieces within reach when switching projects.',
    detail:
      'You choose what to keep from the clipboard. Refetch stores the collection locally and lets you search and preview entries before pasting them.',
    images: [
      ['1a.webp', 'Saved items'],
      ['1b.webp', 'Finding an item'],
      ['1c.webp', 'Previewing code'],
    ],
  },
  {
    slug: 'dotviewer',
    name: 'dotViewer',
    group: 'Mac apps',
    url: 'https://dotviewer.app',
    summary: 'Preview code, Markdown and dotfiles in Finder with Quick Look.',
    price: 'Free',
    platform: 'macOS 15+',
    spec: ['Processor', 'Apple silicon, Intel'],
    download: 'https://www.dotviewer.app/download/latest',
    purpose:
      'Opening a whole project to check one config file is a detour. I built dotViewer so a tap on the space bar in Finder is enough.',
    detail:
      'A Quick Look extension renders syntax-highlighted files and Markdown. Switch between the formatted document and its source, or search for a specific line.',
    images: [
      ['read.webp', 'Rendered Markdown'],
      ['code.webp', 'JavaScript preview'],
      ['search.webp', 'Source search'],
    ],
  },
  {
    slug: 'smally-mac',
    name: 'Smally for Mac',
    group: 'Mac apps',
    url: 'https://smally.app/downloads',
    summary: 'Compress, resize, crop and convert images locally on your Mac.',
    price: 'Free manual use',
    platform: 'macOS 14+',
    spec: ['Processor', 'Apple silicon'],
    action: 'Get Smally for Mac',
    purpose:
      'I wanted the image tools from Smally to work on a folder of files without uploading the originals. The Mac app brings that workflow to the desktop.',
    detail:
      'Processing runs on your device without an account. Folder automation and preset sync require a linked account with an eligible subscription.',
    note: 'Screenshots show the earlier version, called Tinify.',
    images: [
      ['queue.webp', 'Image queue'],
      ['start.webp', 'Importing images'],
      ['crop.webp', 'Crop controls'],
    ],
  },
]

function product(
  group: Product['group'],
  slug: string,
  name: string,
  url: string,
  summary: string,
  purpose: string,
  detail: string,
  price?: string,
): Product {
  return { group, slug, name, url, summary, purpose, detail, price }
}
const web = 'Web apps'
const dev = 'Developer tools'
export const products: Product[] = [
  ...macApps,
  product(
    web,
    'smally',
    'Smally',
    'https://smally.app',
    'Optimize images in your browser or through an API.',
    'I built Smally to make preparing images for the web a repeatable step, whether you have one file or a whole pipeline.',
    'The web tools cover compression, resizing, cropping and conversion. Developers can use the API, MCP server or GitHub Action. API usage has separate limits.',
    'Free web tools',
  ),
  product(
    web,
    'hilsa',
    'Hilsa',
    'https://hilsa.no',
    'Create newsletters that look like your website.',
    'I wanted the first newsletter to feel familiar to people who already know the website.',
    'Hilsa uses the visual style of a website as a starting point. It handles signups, confirmation and unsubscribes. Plans scale with contact count.',
    'From NOK 99/mo excl. VAT',
  ),
  product(
    web,
    'spiss',
    'Spiss',
    'https://www.spiss.app',
    'Match your CV to a job listing or tender.',
    'I built Spiss to help people show relevant experience and spot requirements they have yet to document.',
    'The comparison links requirements back to source material so you can check each claim before using it.',
    'One free CV',
  ),
  product(
    web,
    'riddy',
    'Riddy',
    'https://riddy.app',
    'Find the senders filling up your inbox.',
    'I wanted a way to review recurring mail by sender across multiple accounts.',
    'Riddy groups messages by sender. You decide what goes to the trash and can undo the move while the messages are still there.',
  ),
  product(
    web,
    'tintful',
    'Tintful',
    'https://tintful.app',
    'Turn one color into light and dark UI themes.',
    'I built Tintful to see how a brand color behaves on buttons, text and backgrounds.',
    'The generator assigns colors to interface roles and checks contrast before you export a theme.',
  ),
  {
    ...dbhost,
    slug: 'dbhost',
    group: web,
    applicationCategory: 'DeveloperApplication',
    action: 'Visit DBHost',
    price: 'Free plan available',
    purpose:
      'I built DBHost so small teams could use Postgres without running a database server. Create a database, copy the connection string and set DATABASE_URL in your app.',
    detail:
      'I built and run the PostgreSQL 16 infrastructure with PgBouncer and TLS. I designed and built the web dashboard around three separate logins for app traffic, schema changes and read-only reports. You can also check performance and restore daily backups there.',
    images: [
      ['preview.webp', 'DBHost landing page showing how to connect an app'],
      ['dashboard.webp', 'Database dashboard with storage and connection counts'],
      ['connect.webp', 'Connection settings with separate SQL logins and Next.js starters'],
    ],
    links: [
      { label: 'Dashboard', url: 'https://dbhost.app/dashboard' },
      { label: 'Pricing', url: 'https://dbhost.app/pricing' },
      { label: 'Docs', url: 'https://docs.dbhost.app/' },
      { label: 'Next.js starters', url: 'https://docs.dbhost.app/guides/nextjs-postgres' },
      { label: 'REST API', url: 'https://docs.dbhost.app/api-reference/introduction' },
      { label: 'SDK and MCP', url: 'https://docs.dbhost.app/guides/sdk-mcp' },
    ],
  },
  product(
    web,
    'rampkit',
    'Rampkit',
    'https://rampkit.app',
    'Generate a twelve-step color scale from a hex value.',
    'I wanted to explore a palette as a sequence of related shades.',
    'Rampkit builds twelve steps from a base color and lets you compare shades side by side.',
  ),
  product(
    web,
    'colorpalette',
    'ColorPalette',
    'https://colorpalette.dev',
    'Build a palette and export it as code.',
    'I built this to shorten the path from choosing colors to using them in a project.',
    'The same palette can be exported as code snippets for different programming languages.',
  ),
  product(
    web,
    'qr-kode',
    'QR-kode',
    'https://qr-kode.app',
    'Create QR codes from links or text.',
    'I wanted a simple QR generator in Norwegian.',
    'The preview updates as you change the content and styling. Download the result when it looks right.',
    'Free',
  ),
  product(
    web,
    'strek-kode',
    'Strek-kode',
    'https://strek-kode.no',
    'Turn numbers or text into barcodes.',
    'I built a small tool for making a barcode without installing software.',
    'Enter the value, check the preview and download the barcode from the browser.',
    'Free',
  ),
  product(
    web,
    'taskbuddy',
    'TaskBuddy',
    'https://taskbuddy.dev',
    'Organize tasks in a customizable dashboard.',
    'I wanted a task list that could adapt to different ways of working.',
    'The application combines account authentication with configurable task views.',
  ),
  product(
    web,
    'sonio',
    'Sonio',
    'https://sonio.fm',
    'Share tracks and discover new music.',
    'I built Sonio to explore both sides of a music platform, from uploading a track to discovering it as a listener.',
    'The platform connects audio uploads, streaming and discovery in a single web interface.',
  ),
  product(
    dev,
    'motioned',
    'Motioned',
    'https://motioned.io',
    'Preview micro-interactions and export their code.',
    'I built Motioned to compare small interface movements before committing to an implementation.',
    'Pick a preset and export the effect as code, including CSS Modules. The optional generator uses your own API key and may incur provider charges.',
    'Free presets',
  ),
  product(
    dev,
    'react-glaze',
    'React Glaze',
    'https://react-glaze.app',
    'Compose glass surfaces and menus in React.',
    'I wanted to apply glass effects to existing components while keeping control of their styling.',
    'The React 19 library provides composable surfaces and animated menus for React and Next.js.',
    'Free · MIT',
  ),
  product(
    dev,
    'pxpeek',
    'PxPeek',
    'https://www.pxpeek.com',
    'See relative CSS units in pixels inside JetBrains IDEs.',
    'I wanted to understand the size behind a CSS value without leaving the editor.',
    'The plugin shows pixel equivalents inline or at the end of a line.',
    'Free',
  ),
  product(
    dev,
    'css-variables-assistant',
    'CSS Variables Assistant',
    'https://www.css-variables-assistant.dev',
    'Look up CSS variables inside JetBrains IDEs.',
    'I built this to make it easier to choose a design token while writing CSS.',
    'Completion, documentation and color swatches bring the value and source of each custom property into the editor.',
    'Free',
  ),
  product(
    dev,
    'payload-img-convert',
    'payload-img-convert',
    'https://payload-img-convert.com',
    'Convert and resize images on upload in Payload CMS.',
    'I wanted image preparation to happen at upload time so editors could work with their original files.',
    'The plugin uses Sharp to resize uploads and produce formats including WebP and AVIF.',
    'Open source',
  ),
]
export const productPath = (slug: string) => '/products/' + slug
export const imagePath = (slug: string, file: string) => productPath(slug) + '/' + file
export function productForURL(url: string) {
  const normalize = (s: string) => s.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
  return products.find((p) => normalize(p.url) === normalize(url))
}
