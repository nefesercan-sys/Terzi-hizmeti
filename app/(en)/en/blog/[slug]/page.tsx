import { BlogIntlPage, blogIntlMetadata, blogIntlParams } from '@/components/BlogIntlPage';

export const dynamicParams = false;
export function generateStaticParams() { return blogIntlParams('en'); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return blogIntlMetadata('en', slug);
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogIntlPage lang="en" slug={slug} />;
}
