import AdreseServisSayfasi, { adresMeta } from '@/components/AdreseServisSayfasi';

export const metadata = adresMeta('de');

export default function Page() {
  return <AdreseServisSayfasi lang="de" />;
}
