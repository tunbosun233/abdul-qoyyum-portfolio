'use client'

import { useId, useState, type FormEvent } from 'react'

import { site } from '@/data/site'
import { cn } from '@/lib/utils'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

const fieldClassName =
  'w-full rounded-sm border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-primary disabled:opacity-60'

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()
  const statusId = useId()
  const isSubmitting = status === 'submitting'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('submitting')

    try {
      const formData = new FormData(form)
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: site.web3FormsAccessKey,
          subject: formData.get('_subject'),
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
        }),
      })
      const data: { success?: boolean } = await response.json()

      if (!response.ok || !data.success) {
        setStatus('error')
        return
      }

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col gap-4 rounded-sm border border-border bg-surface p-8 md:p-10">
        <h3 className="font-display text-2xl font-semibold">Message sent</h3>
        <p className="leading-relaxed text-muted-foreground">
          Thanks for getting in touch. I will reply to the email address you provided.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="self-start text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-primary"
        >
          Send another message
        </button>
      </div>
    )
  }

  const statusMessage =
    status === 'error'
      ? `Your message was not sent. Try again, or email ${site.email} directly.`
      : isSubmitting
        ? 'Sending your message...'
        : ''

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-sm border border-border bg-surface p-6 md:p-10"
    >
      <input type="hidden" name="_subject" value="New message from the portfolio" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={nameId} className="text-sm font-medium">
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            required
            disabled={isSubmitting}
            className={fieldClassName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={emailId} className="text-sm font-medium">
            Email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={isSubmitting}
            className={fieldClassName}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={messageId} className="text-sm font-medium">
          Message
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={6}
          required
          disabled={isSubmitting}
          placeholder="The role or project, timeline, and anything else I should know."
          className={cn(fieldClassName, 'resize-y')}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={statusId} role="status" aria-live="polite" className="text-sm text-muted-foreground">
          {statusMessage}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-primary px-6 text-sm font-semibold sm:w-auto text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          Send message
        </button>
      </div>
    </form>
  )
}
