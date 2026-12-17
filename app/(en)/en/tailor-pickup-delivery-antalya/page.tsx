import AdreseServisSayfasi, { adresMeta } from '@/components/AdreseServisSayfasi';

export const metadata = adresMeta('en');

export default function Page() {
  return <AdreseServisSayfasi lang="en" />;
}
