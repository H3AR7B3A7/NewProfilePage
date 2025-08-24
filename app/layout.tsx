import '@/app/globals.css'
import { ThemeProvider } from '@/app/providers/ThemeProvider'
import { ThemeSelector } from '@/app/features/theme/ThemeSelector'
import Link from 'next/link'

const links = [{ href: '/', label: 'Overview' }]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider>
          <div className="min-h-screen flex flex-col md:flex-row">
            <nav className="bg-primary p-4 flex md:flex-col gap-4 md:w-64">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <main className="flex-1 p-6">{children}</main>
          </div>

          <ThemeSelector />
        </ThemeProvider>
      </body>
    </html>
  )
}

export const metadata = {
  title: "Steven D'Hondt",
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
  },
}
