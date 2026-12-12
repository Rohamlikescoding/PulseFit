import { Suspense } from 'react';
import { LoginRoute } from '../../src/components/auth/LoginRoute';

export const metadata = { title: 'PulseFit — Log in' };

export default function LoginPage() {
  // useSearchParams() requires a Suspense boundary for static export.
  return (
    <Suspense fallback={null}>
      <LoginRoute />
    </Suspense>
  );
}
