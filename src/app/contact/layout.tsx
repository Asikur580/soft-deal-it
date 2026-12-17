import type { Metadata } from "next";

const title = "Contact Us";
const description =
  "Request a free live demo or a project quote from Soft Deal IT. Reach us by email, phone, WhatsApp, or the contact form.";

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
