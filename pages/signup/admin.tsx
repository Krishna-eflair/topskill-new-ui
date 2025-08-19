import React from 'react';
import AuthForm from '../../components/forms/AuthForm';
import AuthLayout from '../../components/layouts/AuthLayout';

const AdminSignupPage: React.FC = () => {
  return (
    <AuthLayout 
      title="Admin Registration" 
      subtitle="Create your admin account to manage the TopSkill platform"
    >
      <AuthForm type="signup" userType="admin" />
    </AuthLayout>
  );
};

export default AdminSignupPage; 