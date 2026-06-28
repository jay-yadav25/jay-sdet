import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jaykumar Yadav - Senior SDET & QA Automation Engineer',
  description: 'Building scalable test automation frameworks with Playwright & TypeScript. 2+ years at Zeus Learning. Specialized in accessibility testing, API testing, and CI/CD integration.',
  keywords: [
    'SDET',
    'QA Automation Engineer',
    'Playwright',
    'Test Automation',
    'WCAG 2.2 Accessibility Testing',
    'REST API Testing',
    'TypeScript',
    'Cucumber BDD',
    'GitHub Actions',
    'CI/CD',
    'Quality Assurance',
  ],
  authors: [{ name: 'Jaykumar Yadav' }],
  openGraph: {
    title: 'Jaykumar Yadav - Senior SDET & QA Automation Engineer',
    description: 'Specialized in Playwright, accessibility testing, and CI/CD integration.',
    url: 'https://jayyadav.vercel.app',
    siteName: 'Jaykumar Yadav Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark-mode">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
        {children}
      </body>
    </html>
  )
}
