import { Suspense } from 'react';
import { SignupRoute } from '../../src/components/auth/SignupRoute';

export const metadata = { title: 'PulseFit — Create account' };

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupRoute />
    </Suspense>
  );
}
