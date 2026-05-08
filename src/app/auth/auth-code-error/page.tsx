import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function AuthCodeError() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/[0.02] border border-white/10 rounded-2xl p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-3 bg-red-500/10 rounded-full">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Authentication Error</h1>
          <p className="text-white/60 text-sm">
            The login link might have expired or has already been used. Please try logging in again.
          </p>
        </div>
        <div className="pt-4">
          <Link href="/login">
            <Button className="w-full bg-white text-black hover:bg-white/90">
              Back to Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
