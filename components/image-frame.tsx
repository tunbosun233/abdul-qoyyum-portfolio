import Image from 'next/image'

import { cn } from '@/lib/utils'

type ImageFrameProps = {
  src?: string
  alt: string
  placeholderLabel: string
  sizes: string
  className?: string
  priority?: boolean
}

export function ImageFrame({ src, alt, placeholderLabel, sizes, className, priority = false }: ImageFrameProps) {
  return (
    <div className={cn('group relative overflow-hidden rounded-sm border border-border bg-surface', className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={90}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center">
          <p className="text-sm text-muted-foreground">{placeholderLabel}</p>
        </div>
      )}
    </div>
  )
}
