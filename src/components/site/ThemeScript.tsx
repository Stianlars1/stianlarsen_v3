export function ThemeScript({ defaultTheme = 'system' }: { defaultTheme?: string }) {
  const script = `
    (() => {
      const saved = localStorage.getItem('portfolio-theme');
      const preference = saved || ${JSON.stringify(defaultTheme)};
      const theme = preference === 'system'
        ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : preference;
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    })();
  `

  return <script dangerouslySetInnerHTML={{ __html: script }} />
}

