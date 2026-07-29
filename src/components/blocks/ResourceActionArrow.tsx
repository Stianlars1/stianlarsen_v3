export function ResourceActionArrow({
  href,
  newTab = false,
}: {
  href: string
  newTab?: boolean | null
}) {
  const opensInNewTab = newTab || /^https?:\/\//.test(href)

  return (
    <>
      <svg aria-hidden="true" className="resource-action-icon" fill="none" viewBox="0 0 20 20">
        <path d="M3.5 10h13M11.5 5l5 5-5 5" />
      </svg>
      {opensInNewTab ? <span className="sr-only"> Opens in a new tab</span> : null}
    </>
  )
}
