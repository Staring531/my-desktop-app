'use client';

import { useRouter } from 'next/navigation';
import { SearchPage } from '../../components/signed';

export default function Page() {
  const router = useRouter();
  return <SearchPage onOk={(path) => router.push(path)} />;
}
