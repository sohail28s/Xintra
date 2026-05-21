import React from 'react';
import { SignUp } from '@clerk/react';

const SignUpPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg font-poppins">
      <SignUp 
        routing="path" 
        path="/sign-up" 
        signInUrl="/sign-in" 
      />
    </div>
  );
};

export default SignUpPage;