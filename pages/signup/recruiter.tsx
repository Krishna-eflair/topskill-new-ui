import React from 'react';
import AuthForm from '../../components/forms/AuthForm';
import AuthLayout from '../../components/layouts/AuthLayout';

const RecruiterSignupPage: React.FC = () => {
  return (
    <AuthLayout 
      title="Join TopSkill" 
      subtitle="Create your recruiter account to start finding the best talent"
    >
      <AuthForm type="signup" userType="recruiter" />
    </AuthLayout>
  );
};

export default RecruiterSignupPage; 