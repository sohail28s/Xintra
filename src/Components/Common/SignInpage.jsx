import React from 'react';
import { SignIn } from '@clerk/react';

const SignInPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg font-poppins">
      <SignIn 
        routing="path" 
        path="/sign-in" 
        signUpUrl="/sign-up" 
      />
    </div>
  );
};

export default SignInPage;