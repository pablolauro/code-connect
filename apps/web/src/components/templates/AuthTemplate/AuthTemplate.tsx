interface Props {
  bannerSrc: string
  bannerAlt?: string
  children: React.ReactNode
}

const symbolStyle: React.CSSProperties = {
  backgroundColor: 'var(--color-symbol)',
  WebkitMaskImage: "url('/S%C3%ADbolo.png')",
  WebkitMaskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center',
  maskImage: "url('/S%C3%ADbolo.png')",
  maskSize: 'contain',
  maskRepeat: 'no-repeat',
  maskPosition: 'center',
}

export function AuthTemplate({ bannerSrc, bannerAlt = '', children }: Props) {
  return (
    <div className="relative min-h-svh flex items-center justify-center p-4 bg-[--color-bg] overflow-hidden">

      {/* Decorative watermark — left */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/3 w-80 h-80 pointer-events-none select-none"
        aria-hidden
        style={symbolStyle}
      />

      {/* Decorative watermark — right */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-80 h-80 pointer-events-none select-none"
        aria-hidden
        style={symbolStyle}
      />

      {/* Card */}
      <div className="relative flex w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl bg-[--color-surface]">

        {/* Banner */}
        <div className="hidden md:block w-[340px] shrink-0">
          <img
            src={bannerSrc}
            alt={bannerAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Form panel */}
        <div className="flex-1 p-8 md:p-10 overflow-y-auto bg-[--color-surface-form]">
          {children}
        </div>

      </div>
    </div>
  )
}
