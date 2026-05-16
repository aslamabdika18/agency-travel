import { DetailPage } from "@/features/destinations/detail-page";
import { destinations } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.id }));
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  return <DetailPage tripId={slug} />;
}
