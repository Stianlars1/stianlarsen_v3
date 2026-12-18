import type { Block, Field } from 'payload'

import { imageFields } from '@/cms/fields/image'
import { linkField, linkTargetField } from '@/cms/fields/link'

/* Every block carries the same two composition controls and nothing else:
   an optional in-page anchor, and a spacing choice. One column, one canvas —
   width and surface options deliberately do not exist. */
const blockSettings = (): Field => ({
  name: 'settings',
  label: 'Composition',
  type: 'group',
  fields: [
    {
      name: 'anchor',
      type: 'text',
      admin: {
        description: 'Optional in-page anchor. Lowercase words separated by hyphens.',
      },
    },
    {
      name: 'spacing',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Tight — pull close to the block above', value: 'tight' },
      ],
    },
  ],
})

const PageHeaderBlock: Block = {
  slug: 'pageHeader',
  interfaceName: 'PageHeaderBlock',
  labels: {
    plural: 'Page headers',
    singular: 'Page header',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'One line of muted text under the title.',
      },
    },
    {
      name: 'showIdentity',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show identity (portrait, name and role from site settings) instead of the title',
    },
    blockSettings(),
  ],
}

const ProseBlock: Block = {
  slug: 'prose',
  interfaceName: 'ProseBlock',
  labels: {
    plural: 'Prose',
    singular: 'Prose',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    blockSettings(),
  ],
}

const IndexListBlock: Block = {
  slug: 'indexList',
  interfaceName: 'IndexListBlock',
  labels: {
    plural: 'Index lists',
    singular: 'Index list',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional muted paragraph under the heading.',
      },
    },
    {
      name: 'command',
      type: 'textarea',
      admin: {
        description: 'Optional copyable command shown as a chip under the description.',
      },
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'meta',
          type: 'text',
          admin: {
            description: 'Short muted text on the right: a category, a year, a source.',
          },
        },
        ...imageFields(),
        {
          name: 'command',
          type: 'textarea',
          admin: {
            description: 'Optional copyable command shown as a chip under this row.',
          },
        },
        linkTargetField(),
      ],
    },
    {
      name: 'initialVisible',
      type: 'number',
      admin: {
        description:
          'Show only this many items with a "show all" control. Leave empty to show everything.',
      },
      min: 1,
    },
    {
      name: 'showAllLabel',
      type: 'text',
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.initialVisible),
      },
      defaultValue: 'Show all',
    },
    {
      name: 'showLessLabel',
      type: 'text',
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.initialVisible),
      },
      defaultValue: 'Show less',
    },
    blockSettings(),
  ],
}

const CardGridBlock: Block = {
  slug: 'cardGrid',
  interfaceName: 'CardGridBlock',
  labels: {
    plural: 'Card grids',
    singular: 'Card grid',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
        },
        ...imageFields(),
        linkTargetField(),
      ],
    },
    blockSettings(),
  ],
}

const CodeBlockBlock: Block = {
  slug: 'codeBlock',
  interfaceName: 'CodeBlockBlock',
  labels: {
    plural: 'Code blocks',
    singular: 'Code block',
  },
  fields: [
    {
      name: 'filename',
      type: 'text',
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'tsx',
      options: [
        { label: 'TSX', value: 'tsx' },
        { label: 'TypeScript', value: 'ts' },
        { label: 'JavaScript', value: 'js' },
        { label: 'CSS', value: 'css' },
        { label: 'HTML', value: 'html' },
        { label: 'Bash', value: 'bash' },
        { label: 'JSON', value: 'json' },
        { label: 'Swift', value: 'swift' },
        { label: 'YAML', value: 'yaml' },
      ],
      required: true,
    },
    {
      name: 'code',
      type: 'code',
      required: true,
    },
    blockSettings(),
  ],
}

const FigureBlock: Block = {
  slug: 'figure',
  interfaceName: 'FigureBlock',
  labels: {
    plural: 'Figures',
    singular: 'Figure',
  },
  fields: [
    ...imageFields({ required: true }),
    {
      name: 'caption',
      type: 'text',
    },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'full',
      options: [
        { label: 'Full column', value: 'full' },
        { label: 'Small (320px)', value: 'small' },
      ],
    },
    blockSettings(),
  ],
}

const CallToActionBlock: Block = {
  slug: 'callToAction',
  interfaceName: 'CallToActionBlock',
  labels: {
    plural: 'Calls to action',
    singular: 'Call to action',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'text',
      type: 'textarea',
    },
    linkField({ required: true }),
    blockSettings(),
  ],
}

export const pageBlocks: Block[] = [
  {
    slug: 'catalog',
    interfaceName: 'CatalogBlock',
    imageURL: '/catalog.svg',
    imageAltText: 'List of projects or resources',
    fields: [
      {
        name: 'source',
        type: 'select',
        required: true,
        defaultValue: 'projects',
        options: [
          { label: 'Products with category filters', value: 'projects' },
          { label: 'Resources grouped by project', value: 'resources' },
          { label: 'Featured products', value: 'featuredProjects' },
          { label: 'Featured resources', value: 'featuredResources' },
        ],
      },
      { name: 'heading', type: 'text' },
      {
        name: 'limit',
        type: 'number',
        min: 1,
        admin: { condition: (_, data) => data.source?.startsWith('featured') },
      },
      {
        name: 'moreLabel',
        type: 'text',
        admin: {
          description: 'Use {count} for the total.',
          condition: (_, data) => data.source?.startsWith('featured'),
        },
      },
      blockSettings(),
    ],
  },
  PageHeaderBlock,
  ProseBlock,
  IndexListBlock,
  CardGridBlock,
  CodeBlockBlock,
  FigureBlock,
  CallToActionBlock,
]
