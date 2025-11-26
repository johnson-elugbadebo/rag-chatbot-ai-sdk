import { SignIn } from '@clerk/clerk-react';

function LoginPage() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <SignIn fallbackRedirectUrl='/chat' />
    </div>
  );
}

export default LoginPage;
