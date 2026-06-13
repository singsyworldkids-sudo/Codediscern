import { AuthForm, AuthLayout } from '@/components/auth/AuthForm'

export default function SignupPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Start auditing your AI-generated code for free">
      <AuthForm mode="signup" />
    </AuthLayout>
  )
}
