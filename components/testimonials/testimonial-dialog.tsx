'use client'

import { useId, useRef, type MouseEvent } from 'react'

import type { Testimonial } from '@/data/testimonials'

export function TestimonialDialog({ testimonial }: { testimonial: Testimonial }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  function openDialog() {
    dialogRef.current?.showModal()
  }

  function closeDialog() {
    dialogRef.current?.close()
  }

  function closeOnBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeDialog()
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="self-start text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-primary"
      >
        Read full testimonial<span className="sr-only"> from {testimonial.name}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={closeOnBackdropClick}
        className="m-auto max-h-[85dvh] w-[calc(100%-2.5rem)] max-w-2xl overflow-y-auto rounded-sm border border-border bg-background text-foreground opacity-0 translate-y-2 transition-[opacity,translate,display,overlay] duration-300 ease-out transition-discrete open:translate-y-0 open:opacity-100 starting:translate-y-2 starting:opacity-0 backdrop:bg-background/80 backdrop:backdrop-blur-sm backdrop:transition-opacity backdrop:duration-300 starting:backdrop:opacity-0 open:backdrop:opacity-100 motion-reduce:transition-none"
      >
        <div className="flex flex-col gap-6 p-6 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
              <h3 id={titleId} className="font-display text-xl font-semibold">
                {testimonial.name}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{testimonial.role}</p>
              {testimonial.relationship || testimonial.date ? (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {[testimonial.relationship, testimonial.date].filter(Boolean).join(' · ')}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={closeDialog}
              className="inline-flex h-11 shrink-0 items-center rounded-sm border border-border px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:outline-primary"
            >
              Close
            </button>
          </div>

          <div className="flex flex-col gap-5 text-base leading-relaxed">
            {testimonial.quote.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {testimonial.linkedinUrl ? (
            <a
              href={testimonial.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-primary"
            >
              View LinkedIn profile<span className="sr-only"> of {testimonial.name}</span>
            </a>
          ) : null}
        </div>
      </dialog>
    </>
  )
}
