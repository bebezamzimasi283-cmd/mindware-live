import "./globals.css";

export const metadata = {
  title: "MINDWARE LIVE",
  description: "Watch and join the MINDWARE LIVE community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
