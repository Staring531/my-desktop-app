'use client';

import { useRouter } from 'next/navigation';
import { use } from 'react';
import { UsernameCalendarPage } from '../../../components/signed';

export function UsernameScreen({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const router = useRouter();
  return <UsernameCalendarPage username={username} onOk={(path) => router.push(path)} />;
}
