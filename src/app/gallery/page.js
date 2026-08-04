import GalleryPage from "@/components/GalleryPage";
import { business } from "@/config";

export const metadata = {
  title: `Media Gallery | ${business.identity.name}`,
  description: `Browse our dental clinic gallery — clinic tours, technology, team photos, and patient case images at ${business.identity.name}.`,
  metadataBase: new URL(business.seo.siteUrl),
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `Media Gallery | ${business.identity.name}`,
    description: `Browse our dental clinic gallery — clinic tours, technology, team photos, and patient case images at ${business.identity.name}.`,
    siteName: business.seo.siteName,
    locale: business.identity.locale,
    type: "website",
  },
};

export default function Page() {
  return <GalleryPage />;
}