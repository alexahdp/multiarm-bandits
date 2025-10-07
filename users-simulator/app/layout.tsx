import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Users Simulator',
  description: 'Multiarm Bandit Experiment - Users Simulator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
