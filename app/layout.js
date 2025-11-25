import './globals.css'

export const metadata = {
  title: 'Subjectivism Test',
  description: 'A personality assessment questionnaire',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

