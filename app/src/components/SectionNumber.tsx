type SectionNumberProps = {
  children: React.ReactNode
  className?: string
}

/** The small blue label above every section heading. */
export default function SectionNumber({ children, className = '' }: SectionNumberProps) {
  return (
    <span
      className={`inline-block text-[10px] font-bold leading-[1.5] tracking-[0.14em] text-accentDark ${className}`}
    >
      {children}
    </span>
  )
}
