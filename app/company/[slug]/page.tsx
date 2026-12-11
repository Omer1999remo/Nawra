import { notFound } from 'next/navigation';
import { InfoPage, type InfoPageSlug } from '@/components/site/info-page';

const slugs: InfoPageSlug[] = ['story', 'stockists', 'journal', 'careers'];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default function CompanyRoute({ params }: { params: { slug: string } }) {
  if (!slugs.includes(params.slug as InfoPageSlug)) notFound();

  return <InfoPage slug={params.slug as InfoPageSlug} />;
}
