import "../../globals.css"

export const metadata = {
  title: "sign up",
  description: "Professional sign up page with name and phone authentication",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
