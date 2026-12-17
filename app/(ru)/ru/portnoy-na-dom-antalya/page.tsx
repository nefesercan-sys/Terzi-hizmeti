import AdreseServisSayfasi, { adresMeta } from '@/components/AdreseServisSayfasi';

export const metadata = adresMeta('ru');

export default function Page() {
  return <AdreseServisSayfasi lang="ru" />;
}
