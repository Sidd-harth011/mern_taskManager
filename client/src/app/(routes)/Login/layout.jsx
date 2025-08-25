import "../../globals.css"

export const metadata = {
  title: "login",
  description: "Professional login page with phone and password authentication",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
