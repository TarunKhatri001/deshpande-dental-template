import JournalsPage from "@/components/JournalsPage";
import { business } from "@/config";

export const metadata = {
  title: `Research Journals | ${business.identity.name}`,
  description: `Published research journals, certifications, and academic achievements at ${business.identity.name}.`,
  metadataBase: new URL(business.seo.siteUrl),
  alternates: { canonical: "/journals" },
  openGraph: {
    title: `Research Journals | ${business.identity.name}`,
    description: `Published research journals, certifications, and academic achievements at ${business.identity.name}.`,
    siteName: business.seo.siteName,
    locale: business.identity.locale,
    type: "website",
  },
};

export default function Page() {
  return <JournalsPage />;
}