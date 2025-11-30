export const metadata = {
  title: 'तोता, बंदर और खरगोश की कहानी',
  description: 'एक प्यारी सी कार्टून कहानी',
}

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
