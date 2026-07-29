import Image from 'next/image'

import { CMSLink } from '@/components/site/CMSLink'
import { ProfileLinkIcon } from '@/components/site/ProfileLinkIcon'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import type { SiteSetting } from '@/payload-types'

export function IdentityPanel({ settings }: { settings: SiteSetting }) {
  const portrait = resolveMedia(settings.identity.portrait)

  return (
    <aside className="identity-panel" aria-label="About Stian Larsen">
      <div className="identity-summary">
        {portrait ? (
          <Image
            alt={portrait.alt}
            className="identity-portrait"
            height={176}
            priority
            src={resolveMediaSource(portrait)}
            width={176}
          />
        ) : null}
        <div>
          <p className="identity-name">{settings.identity.name}</p>
          <p className="identity-meta">{settings.identity.workingTitle}</p>
          {settings.identity.location ? (
            <p className="identity-meta">{settings.identity.location}</p>
          ) : null}
        </div>
      </div>
      {settings.identity.links?.length ? (
        <nav aria-label="Personal links" className="identity-links">
          <ul>
            {settings.identity.links.map((link) => (
              <li key={link.id ?? link.url}>
                <CMSLink href={link.url} newTab={Boolean(link.newTab)}>
                  <ProfileLinkIcon href={link.url} label={link.label} />
                  {link.label}
                </CMSLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </aside>
  )
}
