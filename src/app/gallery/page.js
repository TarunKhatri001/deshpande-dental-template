import MediaGallery from "../../components/MediaGallery";
import websiteData from "@/data/websiteData.json";

export default function Gallery() {
  return (
    <div className="px-8 md:px-20 pb-16 md:pb-32">
      <MediaGallery items={websiteData.gallery} />
    </div>
  );
}
