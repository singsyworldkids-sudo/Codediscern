'use client'
import { create } from 'zustand'
import type { AuditResult } from '@/types'

interface AuditStore {
  code: string
  result: AuditResult | null
  loading: boolean
  error: string | null
  activeTab: 'split' | 'original' | 'refactored'
  setCode: (code: string) => void
  setResult: (result: AuditResult | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setActiveTab: (tab: 'split' | 'original' | 'refactored') => void
  reset: () => void
}

export const useAuditStore = create<AuditStore>((set) => ({
  code: DEFAULT_CODE,
  result: null,
  loading: false,
  error: null,
  activeTab: 'split',
  setCode: (code) => set({ code }),
  setResult: (result) => set({ result }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setActiveTab: (activeTab) => set({ activeTab }),
  reset: () => set({ code: DEFAULT_CODE, result: null, error: null }),
}))

const DEFAULT_CODE = `// AI-generated auth function — paste your own code here
async function loginUser(username, password) {
  const query = "SELECT * FROM users WHERE username = '" 
    + username + "' AND password = '" + password + "'";
  const result = await db.query(query);
  
  if (result.rows.length > 0) {
    const user = result.rows[0];
    const token = jwt.sign(user, 'secret123', { expiresIn: '30d' });
    localStorage.setItem('token', JSON.stringify(user));
    return { success: true, token, user };
  }
  return { success: false };
}`
