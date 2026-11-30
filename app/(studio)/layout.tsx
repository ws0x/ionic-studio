import "../globals.css";

export const metadata = {
  title: "Ionic Content Studio",
  robots: { index: false, follow: false, noarchive: true },
};

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
