import type { Field } from 'payload'

/* Shared upload controls for any block that shows an image.

   The dark-theme image is optional: when it is empty the light image is reused
   in dark mode, and "Invert in dark theme" still applies to it. A monochrome
   mark therefore needs one file, not two — tick the invert box and a black logo
   renders white on the dark canvas. Anything with real colour needs a proper
   dark asset instead, since inverting would shift every hue. */
export const imageFields = ({ required = false }: { required?: boolean } = {}): Field[] => [
  {
    name: 'image',
    type: 'upload',
    relationTo: 'media',
    required,
  },
  {
    name: 'invertLight',
    type: 'checkbox',
    defaultValue: false,
    label: 'Invert in light theme',
    admin: {
      condition: (_, siblingData) => Boolean(siblingData?.image),
      description: 'Flips the image to its negative, for a light mark on the light canvas.',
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
      description: 'Flips whichever image shows in dark theme, for a dark mark on the dark canvas.',
    },
  },
]
