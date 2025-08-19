import React from 'react';
import AuthForm from '../../components/forms/AuthForm';
import AuthLayout from '../../components/layouts/AuthLayout';

const TalentSignupPage: React.FC = () => {
  return (
    <AuthLayout 
      title="Join TopSkill" 
      subtitle="Create your talent account to discover amazing opportunities"
    >
      <AuthForm type="signup" userType="talent" />
    </AuthLayout>
  );
};

export default TalentSignupPage; 