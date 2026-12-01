import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Revival Centre International | Transforming Lives",
  description: "A place of worship, the Word, fellowship and transformation. Join Revival Centre International in Johannesburg.",
  applicationName: "Revival Centre International"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
