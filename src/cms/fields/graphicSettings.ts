import type { Field } from 'payload'

type GraphicVariantOption = {
  label: string
  value: string
}

type GraphicSettingsOptions = {
  allowInteraction?: boolean
  allowTokens?: boolean
  defaultVariant: string
  defaultTone?: 'auto' | 'dark' | 'light'
  description?: string
  hideVariant?: boolean
  label?: string
  name?: string
  variants: GraphicVariantOption[]
}

export const heroGraphicOptions: GraphicVariantOption[] = [
  { label: 'None', value: 'none' },
  { label: 'Origin system', value: 'originSystem' },
  { label: 'Work archive', value: 'workArchive' },
  { label: 'Application windows', value: 'appWindows' },
  { label: 'Resource registry', value: 'resourceRegistry' },
  { label: 'Identity contours', value: 'identityContours' },
  { label: 'Contact signal', value: 'contactSignal' },
]

export const featureGraphicOptions: GraphicVariantOption[] = [
  { label: 'Product flow', value: 'productFlow' },
  { label: 'macOS stage', value: 'macOSStage' },
  { label: 'Resource hub', value: 'resourceHub' },
  { label: 'Identity path', value: 'identityPath' },
  { label: 'Contact channel', value: 'contactChannel' },
]

export const transitionGraphicOptions: GraphicVariantOption[] = [
  { label: 'Light to ink', value: 'lightToInk' },
  { label: 'Ink to light', value: 'inkToLight' },
  { label: 'Quiet fold', value: 'quietFold' },
]

export const graphicTokenFields: Field[] = [
  {
    name: 'label',
    type: 'text',
    required: true,
    admin: {
      description: 'Short accessible label such as Station or npm.',
    },
  },
  {
    name: 'icon',
    type: 'upload',
    relationTo: 'media',
    admin: {
      description: 'Optional real product or project icon.',
    },
  },
]

export const graphicSettings = ({
  allowInteraction = false,
  allowTokens = false,
  defaultVariant,
  defaultTone = 'auto',
  description = 'Choose a curated illustration and how it should behave.',
  hideVariant = false,
  label = 'Graphic',
  name = 'graphic',
  variants,
}: GraphicSettingsOptions): Field => ({
  name,
  label,
  type: 'group',
  admin: {
    description,
  },
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: defaultVariant,
      label: 'Illustration',
      options: variants,
      required: true,
      admin: hideVariant ? { hidden: true } : undefined,
    },
    {
      name: 'tone',
      type: 'select',
      defaultValue: defaultTone,
      label: 'Tone',
      options: [
        { label: 'Automatic', value: 'auto' },
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
      ],
      required: true,
    },
    {
      name: 'motion',
      type: 'select',
      defaultValue: 'once',
      label: 'Motion',
      options: [
        { label: 'Static', value: 'static' },
        { label: 'Play once', value: 'once' },
        ...(allowInteraction ? [{ label: 'On interaction', value: 'interaction' }] : []),
      ],
      required: true,
      admin: {
        description: allowInteraction
          ? 'Interaction responds to hover and keyboard focus when the card has a link.'
          : 'Play once is subtle and respects reduced-motion preferences.',
      },
    },
    {
      name: 'intensity',
      type: 'select',
      defaultValue: 'quiet',
      label: 'Intensity',
      options: [
        { label: 'Quiet', value: 'quiet' },
        { label: 'Balanced', value: 'balanced' },
      ],
      required: true,
    },
    ...(allowTokens
      ? [
          {
            name: 'tokens',
            type: 'array' as const,
            label: 'Graphic tokens',
            maxRows: 3,
            admin: {
              description:
                'Optional real project identities used by application and resource illustrations.',
            },
            fields: graphicTokenFields,
          },
        ]
      : []),
  ],
})
