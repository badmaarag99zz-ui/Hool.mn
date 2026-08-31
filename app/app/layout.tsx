import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hool.mn",
  description: "Гэрт байгаа орцоороо ямар хоол хийхээ олоорой",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
