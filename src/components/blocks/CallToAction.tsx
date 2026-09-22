import { SmartLink } from '@/components/site/SmartLink'

type CallToActionProps = {
  anchor?: string | null
  heading: string
  text?: string | null
  link: { href: string; internal: boolean; label: string; newTab: boolean }
}

export function CallToAction({ anchor, heading, link, text }: CallToActionProps) {
  return (
    <section className="section call-to-action" id={anchor ?? undefined}>
      <h2>{heading}</h2>
      {text ? <p>{text}</p> : null}
      <SmartLink href={link.href} internal={link.internal} newTab={link.newTab}>
        {link.label}
      </SmartLink>
    </section>
  )
}
