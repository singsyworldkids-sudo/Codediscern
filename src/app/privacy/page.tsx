import { LegalPage } from '@/components/legal/LegalPage'

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="June 2026"
      sections={[
        {
          heading: '1. What We Collect',
          body: 'We collect your email address and name when you create an account. We also store the code you submit for audits along with the resulting analysis, scores, and refactored output, tied to your account so you can view your history.',
        },
        {
          heading: '2. How We Use Your Code',
          body: 'Submitted code is sent to our AI audit engine (Google Gemini) for analysis. We do not use your submitted code to train any models, and we do not share it with third parties beyond what is required to generate the audit.',
        },
        {
          heading: '3. Data Storage',
          body: 'Account data and audit history are stored securely in Supabase (PostgreSQL) with row-level security, meaning only you can access your own audits.',
        },
        {
          heading: '4. Third-Party Services',
          body: 'We use Supabase for authentication and database, Google Gemini for code analysis, and Vercel for hosting. Each of these providers has its own privacy policy governing data they process.',
        },
        {
          heading: '5. Your Rights',
          body: 'You can request deletion of your account and all associated data at any time by contacting us. You can also export your audit history from your dashboard.',
        },
        {
          heading: '6. Cookies',
          body: 'We use essential cookies for authentication sessions only. We do not use tracking or advertising cookies.',
        },
        {
          heading: '7. Contact',
          body: 'For privacy-related questions, reach out via the contact information on our About page.',
        },
      ]}
    />
  )
}
