import type { Block } from 'payload'

import { ContactCallToActionBlock } from './ContactCallToAction'
import { ExperienceTimelineBlock } from './ExperienceTimeline'
import { FeaturedResourceBlock } from './FeaturedResource'
import { FeatureShowcaseBlock } from './FeatureShowcase'
import { GraphicTransitionBlock } from './GraphicTransition'
import { HeroBlock } from './Hero'
import { LinkListBlock } from './LinkList'
import { MacOSApplicationsBlock } from './MacOSApplications'
import { MediaBlock } from './Media'
import { OpenSourceProjectsBlock } from './OpenSourceProjects'
import { ProjectListBlock } from './ProjectList'
import { ResourceHeroBlock } from './ResourceHero'
import { ResourceLinksBlock } from './ResourceLinks'
import { ResourcesBlock } from './Resources'
import { RichTextIntroductionBlock } from './RichTextIntroduction'
import { SelectedWorkBlock } from './SelectedWork'
import { TodayBlock } from './Today'

export const pageBlocks: Block[] = [
  HeroBlock,
  ResourceHeroBlock,
  FeatureShowcaseBlock,
  GraphicTransitionBlock,
  RichTextIntroductionBlock,
  TodayBlock,
  LinkListBlock,
  SelectedWorkBlock,
  ProjectListBlock,
  ExperienceTimelineBlock,
  MacOSApplicationsBlock,
  FeaturedResourceBlock,
  ResourceLinksBlock,
  ResourcesBlock,
  OpenSourceProjectsBlock,
  MediaBlock,
  ContactCallToActionBlock,
]
