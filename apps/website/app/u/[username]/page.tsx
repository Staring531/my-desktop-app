import { Suspense } from 'react';
import { UsernameScreen } from './screen';

export default function UsernameRoute({ params }: { params: Promise<{ username: string }> }) {
  return (
    <Suspense fallback={null}>
      <UsernameScreen params={params} />
    </Suspense>
  );
}
