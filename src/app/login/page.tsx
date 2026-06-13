import { AuthForm, AuthLayout } from '@/components/auth/AuthForm'

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Log in to access your audit history">
      <AuthForm mode="login" />
    </AuthLayout>
  )
}
