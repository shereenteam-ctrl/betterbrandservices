import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Better Brand Services',
      },
    ],
    links: [
      {
        rel: 'icon',
        href: '/BBS%20logo%2048x48.jpg',
        type: 'image/jpeg',
      },
    ],
  }),

  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
        <script src="https://site-watch-5303eeec.base44.app/sw.js" data-site="6b2dac367320774168d4dd89" data-exclude="/builder" defer></script>
      </body>
    </html>
  )
}