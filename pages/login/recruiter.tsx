import React from 'react';
import AuthForm from '../../components/forms/AuthForm';
import AuthLayout from '../../components/layouts/AuthLayout';

const RecruiterLoginPage: React.FC = () => {
  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to your recruiter account to find the best talent"
    >
      <AuthForm type="login" userType="recruiter" />
    </AuthLayout>
  );
};

export default RecruiterLoginPage; 