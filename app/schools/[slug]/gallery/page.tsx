import { galleryService } from "@/app/services/gallery.service";
import { schoolService } from "@/app/services/school.service";

import GalleryGrid from "@/components/schools/GalleryGrid";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function GalleryPage({ params }: PageProps) {
  const { slug } = await params;

  const [school, images] = await Promise.all([
    schoolService.getBySlug(slug),
    galleryService.list(slug),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-blue-600">{school.name}</p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          School Gallery
        </h1>
      </div>

      <GalleryGrid images={images} />
    </div>
  );
}
