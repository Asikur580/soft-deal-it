import type { Metadata } from "next";

const title = "About Us";
const description =
  "Soft Deal IT is a software and digital agency in Rajshahi, Bangladesh. We build sales, shop POS, HRM, CRM, and e-commerce systems, plus websites and mobile apps, for clients in Bangladesh and abroad.";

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
