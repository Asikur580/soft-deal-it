import type { Metadata } from "next";

const title = "Portfolio";
const description =
  "10+ live client systems by Soft Deal IT, including Sales Management, Shop Management POS, HRM, and E-Commerce platforms.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | Soft Deal IT`,
    description,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
