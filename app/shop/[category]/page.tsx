import { notFound } from 'next/navigation';
import { CategoryPage } from '@/components/site/category-page';
import { categories } from '@/lib/products';

export function generateStaticParams() {
  return categories
    .filter((category) => category.id !== 'all')
    .map((category) => ({ category: category.id }));
}

export default function ShopCategoryRoute({ params }: { params: { category: string } }) {
  const category = categories.find((item) => item.id === params.category && item.id !== 'all');

  if (!category) notFound();

  return <CategoryPage category={category.id} />;
}
