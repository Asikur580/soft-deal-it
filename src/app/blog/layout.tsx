import type { Metadata } from "next";

const title = "Blog";
const description =
  "Practical articles on web development, mobile engineering, cloud architecture, and product design from the Soft Deal IT team.";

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
