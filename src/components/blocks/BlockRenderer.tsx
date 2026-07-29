import { ContactCallToActionBlock } from './ContactCallToActionBlock'
import { ExperienceTimelineBlock } from './ExperienceTimelineBlock'
import { FeatureShowcaseBlock } from './FeatureShowcaseBlock'
import { FeaturedResourceBlock } from './FeaturedResourceBlock'
import { GraphicTransitionBlock } from './GraphicTransitionBlock'
import { HeroBlock } from './HeroBlock'
import { LinkListBlock } from './LinkListBlock'
import { MacOSApplicationsBlock } from './MacOSApplicationsBlock'
import { MediaBlock } from './MediaBlock'
import { OpenSourceProjectsBlock } from './OpenSourceProjectsBlock'
import { ProjectListBlock } from './ProjectListBlock'
import { ResourceHeroBlock } from './ResourceHeroBlock'
import { ResourceLinksBlock } from './ResourceLinksBlock'
import { ResourcesBlock } from './ResourcesBlock'
import { RichTextIntroductionBlock } from './RichTextIntroductionBlock'
import { SelectedWorkBlock } from './SelectedWorkBlock'
import { TodayBlock } from './TodayBlock'
import type { PageBlock } from './types'

export function BlockRenderer({ blocks }: { blocks: PageBlock[] }) {
  return blocks.map((block) => {
    switch (block.blockType) {
      case 'hero':
        return <HeroBlock block={block} key={block.id ?? block.blockType} />
      case 'resourceHero':
        return <ResourceHeroBlock block={block} key={block.id ?? block.blockType} />
      case 'featureShowcase':
        return <FeatureShowcaseBlock block={block} key={block.id ?? block.blockType} />
      case 'graphicTransition':
        return <GraphicTransitionBlock block={block} key={block.id ?? block.blockType} />
      case 'richTextIntroduction':
        return <RichTextIntroductionBlock block={block} key={block.id ?? block.blockType} />
      case 'today':
        return <TodayBlock block={block} key={block.id ?? block.blockType} />
      case 'linkList':
        return <LinkListBlock block={block} key={block.id ?? block.blockType} />
      case 'selectedWork':
        return <SelectedWorkBlock block={block} key={block.id ?? block.blockType} />
      case 'projectList':
        return <ProjectListBlock block={block} key={block.id ?? block.blockType} />
      case 'experienceTimeline':
        return <ExperienceTimelineBlock block={block} key={block.id ?? block.blockType} />
      case 'macOSApplications':
        return <MacOSApplicationsBlock block={block} key={block.id ?? block.blockType} />
      case 'featuredResource':
        return <FeaturedResourceBlock block={block} key={block.id ?? block.blockType} />
      case 'resourceLinks':
        return <ResourceLinksBlock block={block} key={block.id ?? block.blockType} />
      case 'resources':
        return <ResourcesBlock block={block} key={block.id ?? block.blockType} />
      case 'openSourceProjects':
        return <OpenSourceProjectsBlock block={block} key={block.id ?? block.blockType} />
      case 'mediaBlock':
        return <MediaBlock block={block} key={block.id ?? block.blockType} />
      case 'contactCallToAction':
        return <ContactCallToActionBlock block={block} key={block.id ?? block.blockType} />
      default:
        return null
    }
  })
}
