import type { Field } from 'payload'

/* Shared upload controls for logos and product icons.

   The dark-theme image is optional: when it is empty the light image is reused
   in dark mode, and "Invert in dark theme" still applies to it. A monochrome
   logo therefore needs one file, not two — tick the invert box and a black mark
   renders white on the dark canvas. */
export const logoFields = (): Field[] => [
  {
    name: 'image',
    type: 'upload',
    relationTo: 'media',
  },
  {
    name: 'invertLight',
    type: 'checkbox',
    defaultValue: false,
    label: 'Invert in light theme',
    admin: {
      condition: (_, siblingData) => Boolean(siblingData?.image),
      description: 'Flips the image to its negative. Use for a white logo on the light canvas.',
    },
  },
  {
    name: 'imageDark',
    type: 'upload',
    relationTo: 'media',
    admin: {
      description: 'Optional. Leave empty to reuse the image above in dark theme.',
    },
  },
  {
    name: 'invertDark',
    type: 'checkbox',
    defaultValue: false,
    label: 'Invert in dark theme',
    admin: {
      condition: (_, siblingData) => Boolean(siblingData?.image || siblingData?.imageDark),
      description: 'Flips whichever image shows in dark theme. Use for a black logo.',
    },
  },
]
