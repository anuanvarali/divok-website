import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DIVOK | Developer Administration",
  description: "Authorized developer administration for DIVOK.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
