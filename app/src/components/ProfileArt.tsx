type ProfileArtProps = {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
}

/** The framed photo used in the hero card and in the About column. */
export default function ProfileArt({ src, alt, className = '', loading }: ProfileArtProps) {
  return (
    <div
      className={`relative grid w-full place-items-center overflow-hidden bg-[linear-gradient(135deg,#dce8ff_0%,#b9c8ff_45%,#e6e0ff_100%)] dark:bg-[linear-gradient(135deg,#162b4c,#27345e_45%,#252044)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className="block h-full w-full object-cover object-center"
      />
    </div>
  )
}
