import EnquiryPageClient from "./EnquiryPageClient";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function EnquirePage({ params }: PageProps) {
  const { slug } = await params;

  return <EnquiryPageClient slug={slug} />;
}
