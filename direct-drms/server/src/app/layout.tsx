import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DIRECT API",
  description: "Backend API for the DIRECT DILG document system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
