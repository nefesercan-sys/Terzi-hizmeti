import { BlogIntlPage, blogIntlMetadata, blogIntlParams } from '@/components/BlogIntlPage';

export const dynamicParams = false;
export function generateStaticParams() { return blogIntlParams('de'); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return blogIntlMetadata('de', slug);
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogIntlPage lang="de" slug={slug} />;
}
