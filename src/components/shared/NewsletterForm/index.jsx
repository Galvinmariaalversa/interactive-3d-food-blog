import { useState } from 'react'
import { Mail, ArrowRight, CheckCircle2, Info } from 'lucide-react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Accessible newsletter form with frontend validation.
 * Explicitly notes demo mode (no backend connected) rather than claiming
 * an email was actually sent or stored remotely.
 */
export function NewsletterForm({ compact = false }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [demoSubmitted, setDemoSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter an email address to continue.')
      return
    }
    if (!EMAIL_RE.test(trimmed)) {
      setError('Please enter a valid email address (for example, hello@kitchen.com).')
      return
    }
    setError('')
    setDemoSubmitted(true)
  }

  if (demoSubmitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#72913A]/45 bg-[#292624]/85 p-5 text-left"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#72913A]" />
          <div className="space-y-1.5">
            <p className="font-editorial text-lg font-semibold text-[#F8F1E7]">
              Demo Preview Confirmed
            </p>
            <p className="text-sm leading-relaxed text-[#F8F1E7]/76">
              Your email (<span className="text-[#DCC8AD]">{email.trim()}</span>) passed
              validation, but this showcase runs in <strong className="font-semibold text-[#F28C45]">demo mode</strong> with
              no live mailing backend connected. Nothing was stored or sent.
            </p>
            <button
              type="button"
              onClick={() => {
                setDemoSubmitted(false)
                setEmail('')
              }}
              className="mt-2 inline-flex cursor-pointer items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#F28C45] hover:underline"
            >
              Try another address
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full space-y-3">
      <div
        className={`flex flex-col gap-3 sm:flex-row ${
          compact ? 'max-w-md' : 'max-w-xl'
        }`}
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <div className="relative flex-1">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F8F1E7]/48" />
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (error) setError('')
            }}
            placeholder="you@kitchen.com"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'newsletter-error' : 'newsletter-demo-note'}
            className={`w-full rounded-full border bg-[#1F1B18]/80 py-3.5 pl-11 pr-4 text-sm text-[#F8F1E7] placeholder:text-[#F8F1E7]/42 transition-colors focus:outline-none ${
              error
                ? 'border-red-400/70 focus:border-red-400'
                : 'border-[#F8F1E7]/18 focus:border-[#F28C45]'
            }`}
          />
        </div>

        <button
          type="submit"
          className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28C45] px-7 py-3.5 text-sm font-semibold text-[#F8F1E7] shadow-[0_10px_28px_rgba(242,140,69,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f59a5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7]"
        >
          <span>Join the Table</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {error ? (
        <p id="newsletter-error" role="alert" className="text-xs font-medium text-red-300">
          {error}
        </p>
      ) : (
        <p
          id="newsletter-demo-note"
          className="flex items-center gap-1.5 text-xs text-[#F8F1E7]/55"
        >
          <Info className="h-3.5 w-3.5 shrink-0 text-[#DCC8AD]/75" />
          <span>Demo mode — frontend validation only; no emails are stored or sent.</span>
        </p>
      )}
    </form>
  )
}
