import React from 'react';
import AuthForm from '../../components/forms/AuthForm';
import AuthLayout from '../../components/layouts/AuthLayout';

const AdminLoginPage: React.FC = () => {
  return (
    <AuthLayout 
      title="Admin Access" 
      subtitle="Sign in to your admin account to manage the platform"
    >
      <AuthForm type="login" userType="admin" />
    </AuthLayout>
  );
};

export default AdminLoginPage; 