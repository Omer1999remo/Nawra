import { notFound } from 'next/navigation';
import { InfoPage, type InfoPageSlug } from '@/components/site/info-page';

const slugs: InfoPageSlug[] = ['shipping', 'returns', 'care-guide', 'contact'];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default function SupportRoute({ params }: { params: { slug: string } }) {
  if (!slugs.includes(params.slug as InfoPageSlug)) notFound();

  return <InfoPage slug={params.slug as InfoPageSlug} />;
}
