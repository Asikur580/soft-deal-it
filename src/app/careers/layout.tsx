import type { Metadata } from "next";

const title = "Careers";
const description =
  "Join Soft Deal IT. See open roles, including our remote, commission-based Freelance Software Sales Executive position.";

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
