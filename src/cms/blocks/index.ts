import type { Block } from 'payload'

import { ContactCallToActionBlock } from './ContactCallToAction'
import { ExperienceTimelineBlock } from './ExperienceTimeline'
import { HeroBlock } from './Hero'
import { LinkListBlock } from './LinkList'
import { MacOSApplicationsBlock } from './MacOSApplications'
import { MediaBlock } from './Media'
import { OpenSourceProjectsBlock } from './OpenSourceProjects'
import { ProjectListBlock } from './ProjectList'
import { ResourcesBlock } from './Resources'
import { RichTextIntroductionBlock } from './RichTextIntroduction'
import { SelectedWorkBlock } from './SelectedWork'
import { TodayBlock } from './Today'

export const pageBlocks: Block[] = [
  HeroBlock,
  RichTextIntroductionBlock,
  TodayBlock,
  LinkListBlock,
  SelectedWorkBlock,
  ProjectListBlock,
  ExperienceTimelineBlock,
  MacOSApplicationsBlock,
  ResourcesBlock,
  OpenSourceProjectsBlock,
  MediaBlock,
  ContactCallToActionBlock,
]

