import { typedRoles } from '../data/site'
import { useTypedRole } from '../hooks/useTypedRole'
import ProfileArt from './ProfileArt'
import Reveal from './Reveal'
import Stats from './Stats'

export default function Hero() {
  const typedRole = useTypedRole(typedRoles)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.25),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(124,108,242,0.25),transparent_40%)] pb-[40px] pt-[70px] w800:pb-[85px] w800:pt-[125px]"
    >
      {/* The soft blob behind the hero copy. */}
      <div
        aria-hidden="true"
        className="absolute -left-[220px] top-[80px] size-[600px] rounded-full bg-[radial-gradient(circle,rgba(36,6,227,0.12),transparent_65%)]"
      />

      <div className="relative z-[1] mx-auto grid w-[min(1160px,calc(100%_-_48px))] grid-cols-[1fr_0.88fr] items-center gap-20 w1050:gap-10 w800:w-[min(100%_-_32px,620px)] w800:grid-cols-1 w800:gap-[50px]">
        <Reveal>
          <div className="flex items-center gap-3 text-[12px] font-bold tracking-[0.22em] text-accent">
            <span className="h-[2px] w-[30px] bg-accent" />
            HELLO, I&apos;M
          </div>

          <h1 className="mb-6 mt-[26px] text-[clamp(64px,8vw,105px)] font-bold leading-[0.9] tracking-[-0.0055em] w800:text-[clamp(58px,17vw,92px)]">
            Mahmoud
            <br />
            Elsayed
          </h1>

          <div className="min-h-8 text-[23px] font-semibold text-ink">
            <span>I&apos;m a </span>
            <span className="text-accent">{typedRole}</span>
            <span className="animate-blink text-accent">|</span>
          </div>

          <p className="mb-[30px] mt-[22px] max-w-[580px] text-[16px] leading-[1.85] text-muted w520:text-[14px]">
            I build responsive, multilingual interfaces in React and Tailwind CSS, and ship them to
            production.
          </p>

          <div className="flex flex-wrap gap-[50px] w520:gap-[15px]">
            <a
              href="#projects"
              className="inline-flex min-h-14 items-center justify-center gap-5 rounded-[13px] border-2 border-accent bg-accent px-6 text-[14px] font-bold text-white transition-[transform,box-shadow,background] duration-[250ms] hover:-translate-y-[3px] hover:shadow-[0_16px_35px_rgba(52,120,246,0.25)] w520:w-full"
            >
              View My Work <span>↗</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-14 items-center justify-center gap-5 rounded-[13px] border-2 border-line px-6 text-[14px] font-bold transition-[transform,box-shadow,background] duration-[250ms] hover:-translate-y-[3px] hover:shadow-[0_16px_35px_rgba(52,120,246,0.25)] w520:w-full"
            >
              Let&apos;s Talk <span>↗</span>
            </a>
          </div>

          <Stats />
        </Reveal>

        <Reveal delay={120} className="relative grid min-h-[600px] place-items-center w800:min-h-[530px] w520:min-h-[455px]">
          <div
            aria-hidden="true"
            className="absolute size-[580px] rounded-full border border-line opacity-70 w800:size-[480px]"
          />
          <div
            aria-hidden="true"
            className="absolute h-[360px] w-[680px] rotate-[25deg] rounded-full border border-[rgba(52,120,246,0.16)] opacity-70"
          />

          <div className="relative z-[2] w-[min(440px,100%)] rotate-[1.5deg] overflow-hidden rounded-[34px] border border-line bg-surface shadow-soft transition-transform duration-500 ease-out hover:-translate-y-2 hover:rotate-0 w800:w-[min(430px,88vw)]">
            <div className="flex items-center justify-between px-5 py-[17px] text-[10px] font-bold tracking-[0.17em] text-muted">
              <span>FRONT-END</span>

              <span className="flex items-center gap-[7px] normal-case tracking-[0.03em]">
                <i className="size-[7px] rounded-full bg-[#54c98b] shadow-[0_0_0_5px_rgba(84,201,139,0.12)]" />
                Available
              </span>
            </div>

            <ProfileArt
              src="img/1.jfif"
              alt="Mahmoud Elsayed"
              className="h-[470px] w800:h-[400px] w520:h-[330px]"
            />
          </div>

          <div className="absolute bottom-[85px] left-[-15px] z-[4] flex animate-float items-center gap-[11px] rounded-[15px] border border-line bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] px-[15px] py-[13px] shadow-soft backdrop-blur-[15px] w800:left-[-2px] w520:bottom-[55px] w520:p-[9px]">
            <span className="grid size-[35px] place-items-center rounded-[10px] bg-accentSoft text-accent w520:size-[30px]">
              &lt;/&gt;
            </span>

            <div>
              <strong className="block text-[11px]">Clean Code</strong>
              <small className="mt-[2px] block text-[9px] text-muted w520:hidden">
                React · Tailwind · JS
              </small>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-[9px] text-[10px] tracking-[0.3em] text-muted w800:hidden"
      >
        <span className="h-[35px] w-px animate-scrollLine bg-muted" />
        SCROLL
      </a>
    </section>
  )
}
