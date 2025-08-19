import React from 'react';
import AuthForm from '../../components/forms/AuthForm';
import AuthLayout from '../../components/layouts/AuthLayout';

const TalentLoginPage: React.FC = () => {
  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to your talent account to discover amazing opportunities"
    >
      <AuthForm type="login" userType="talent" />
    </AuthLayout>
  );
};

export default TalentLoginPage; 