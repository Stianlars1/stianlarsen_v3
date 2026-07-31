type CallToActionProps = {
  anchor?: string | null
  heading: string
  text?: string | null
  link: { href: string; label: string }
}

export function CallToAction({ anchor, heading, link, text }: CallToActionProps) {
  return (
    <section className="section call-to-action" id={anchor ?? undefined}>
      <h2>{heading}</h2>
      {text ? <p>{text}</p> : null}
      <a href={link.href}>{link.label}</a>
    </section>
  )
}
