import { experience } from '../data/site'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

/**
 * The timeline alternates sides: odd entries sit on the right of the centre
 * line, even entries on the left. Everything that flips (alignment, the
 * connector line, the date chip, the accent line on the card) keys off
 * `isEven`.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden pb-[40px] pt-[70px] w800:py-[85px]">
      <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] w800:w-[min(100%_-_32px,620px)]">
        <Reveal>
          <SectionNumber>04 / EXPERIENCE</SectionNumber>
          <h2 className="mt-[15px] text-[clamp(45px,5vw,68px)] font-bold leading-[0.98] tracking-[-0.045em]">
            My learning journey
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-[90px] w-[min(1120px,100%)] pb-10 pt-5 w900:px-[25px] w700:mt-[60px] w700:pl-7 w700:pr-0 w430:pl-[22px]">
          {/* The centre line. */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,transparent,var(--line)_8%,var(--line)_92%,transparent)] opacity-90 w700:left-[7px] w700:translate-x-0 w430:left-[5px]"
          />

          {experience.map((item, index) => {
            const isEven = index % 2 === 1

            return (
              <Reveal
                key={item.id}
                delay={index % 3 === 0 ? 0 : 220}
                className={`group relative mb-[10px] flex min-h-[230px] w-full last:mb-0 w900:mb-[70px] w700:last:mb-[50px] w700:mb-[50px] w700:block w700:min-h-0 ${
                  isEven ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className="absolute left-1/2 top-[29px] z-[5] size-[17px] -translate-x-1/2 rounded-full border border-accent bg-bg shadow-[0_0_0_5px_var(--bg),0_0_20px_rgba(80,140,255,0.12)] w700:left-[7px] w430:left-[5px]">
                  <span className="absolute left-1/2 top-1/2 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
                </div>

                <div
                  className={`relative w-[calc(50%_-_65px)] w900:w-[calc(50%_-_45px)] w700:w-full ${
                    isEven
                      ? 'after:absolute after:right-[-65px] after:top-[37px] after:h-px after:w-[65px] after:bg-line group-hover:after:bg-accent w900:after:right-[-45px] w900:after:w-[45px] w700:after:right-[-21px] w700:after:top-9 w700:after:w-[21px] w430:after:right-[-17px] w430:after:w-[17px]'
                      : 'before:absolute before:left-[-65px] before:top-[37px] before:h-px before:w-[65px] before:bg-line group-hover:before:bg-accent w900:before:left-[-45px] w900:before:w-[45px] w700:before:left-[-21px] w700:before:top-9 w700:before:w-[21px] w430:before:left-[-17px] w430:before:w-[17px]'
                  }`}
                >
                  <div
                    className={`mb-[14px] inline-flex min-h-7 items-center rounded-full border border-line bg-white/[0.015] px-3 py-[5px] text-[9px] font-semibold tracking-[0.13em] text-muted backdrop-blur-[8px] ${
                      isEven ? 'float-right w700:float-none' : ''
                    }`}
                  >
                    {item.date}
                  </div>

                  <div className={`relative overflow-hidden rounded-[18px] border border-line bg-[linear-gradient(145deg,rgba(255,255,255,0.035),rgba(255,255,255,0.008))] px-8 pb-7 pt-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-[transform,border-color,box-shadow] duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)] before:absolute before:-right-20 before:-top-20 before:size-[180px] before:rounded-full before:bg-accent before:opacity-[0.025] before:blur-[25px] after:absolute after:top-0 after:h-px after:w-[70px] after:bg-accent after:opacity-70 hover:-translate-y-[6px] hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--line))] hover:shadow-[0_25px_60px_rgba(0,0,0,0.18),0_0_30px_rgba(80,140,255,0.035)] w700:rounded-[15px] w700:px-[23px] w700:pb-6 w700:pt-[27px] w430:px-[19px] w430:pb-[21px] w430:pt-6 ${
                      isEven ? 'after:right-8' : 'after:left-8'
                    }`}
                  >
                    <span className="absolute right-7 top-6 text-[10px] font-bold tracking-[0.12em] text-accent opacity-75">
                      {item.id}
                    </span>

                    <h3 className="mb-3 mr-[45px] mt-0 text-[21px] font-[650] leading-[1.1] tracking-[-0.02em] text-ink w700:mr-[35px] w430:text-[18px]">
                      {item.title}
                      <br />
                      <small className="text-[#70a1ff]">{item.organisation}</small>
                    </h3>

                    <p
                      className={`m-0 max-w-[500px] text-[13px] leading-[1.85] text-muted ${
                        isEven ? 'ml-auto w700:ml-0' : ''
                      }`}
                    >
                      {item.description}
                    </p>

                    <div className="mt-[22px] flex flex-wrap gap-2 w430:gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex min-h-[30px] items-center justify-center rounded-full border border-line bg-white/[0.012] px-3 py-[5px] text-[11px] text-muted transition duration-300 hover:-translate-y-[2px] hover:border-accent hover:bg-white/[0.025] hover:text-accent w430:px-[10px] w430:text-[10px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn mt-5 inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#3b5582] bg-[#0f1123] px-6 py-2.5 text-[0.875rem] font-medium text-white transition-all duration-300 hover:border-[#6fa1fe] hover:bg-[#161933] hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                    >
                      <span>View Certificate</span>

                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="size-3.5 fill-current transition-transform duration-200 group-hover/btn:-translate-y-[2px] group-hover/btn:translate-x-[2px]"
                      >
                        <path d="M21 3L3 10.53v0.94l6.75 2.78L12.53 21h0.94L21 3z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
