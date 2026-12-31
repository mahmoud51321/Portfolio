import ProfileArt from './ProfileArt'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

const aboutPills = ['React & Tailwind', 'Responsive Design', 'Multilingual UI', 'Performance']

const nowRows = [
  {
    label: 'Studying',
    value: 'Computer science at Zagazig University, final year, graduating July 2027',
  },
  { label: 'Working', value: 'Front-end freelance through the Nafezly platform' },
  {
    label: 'Open to',
    value: 'A junior front-end role or an internship, on site in Egypt or remote',
  },
]

export default function About() {
  return (
    <section id="about" className="relative pb-[40px] pt-[70px] w800:py-[85px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%_-_48px))] grid-cols-[0.75fr_1.25fr] items-start gap-[100px] w800:w-[min(100%_-_32px,620px)] w800:grid-cols-1">
        <Reveal className="flex flex-col">
          <SectionNumber>01 / ABOUT</SectionNumber>

          <ProfileArt
            src="img/3.jfif"
            alt="Mahmoud Elsayed"
            loading="lazy"
            className="mt-[15px] h-[500px] rounded-[25px] w800:h-[400px] w520:h-[330px]"
          />
        </Reveal>

        <Reveal delay={120} className="max-w-[650px] pt-[70px] w800:pt-0">
          <h2 className="mb-10 flex items-center gap-3 text-[xx-large] font-bold tracking-[-0.065em] text-accent">
            <span className="h-[2px] w-[30px] bg-accent" />
            About Me
          </h2>

          <p className="mb-[10px] font-lucida text-[28px] font-bold leading-[1.5] text-ink">
            I&apos;m a Front-End Developer who cares about the details — from the first pixel to the
            final interaction.
          </p>

          <p className="text-[20px] leading-[1.9] text-muted">
            I build responsive, multilingual interfaces in React and Tailwind CSS, with Vite, React
            Router and Framer Motion, on top of a solid base in HTML, CSS, JavaScript and Bootstrap.
            With one teammate I built the front end of Marbix Group&apos;s live corporate site and
            deployed it to their hosting, I contributed to Miora, an Arabic mental-wellness platform
            built with React, and I have delivered three client projects through the Nafezly
            freelance platform. I&apos;m in my final year of Computer Science at Zagazig University,
            graduating in July 2027.
          </p>

          <div className="mt-5 flex flex-wrap gap-[30px]">
            {aboutPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-line px-5 py-2 text-[15px] text-muted"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="mt-[26px] grid rounded-[22px] border border-line bg-surface px-[22px] py-5 shadow-soft">
            {nowRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[96px_1fr] items-baseline gap-[14px] border-b border-line py-[11px] w600:grid-cols-1 w600:gap-1"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  {row.label}
                </span>
                <span className="text-[13px] leading-[1.6]">{row.value}</span>
              </div>
            ))}

            <p className="mt-1 flex items-center gap-[9px] pt-[14px] text-[20px] leading-[1.9] text-muted">
              <i className="size-[7px] shrink-0 rounded-full bg-[#15803d] shadow-[0_0_0_4px_rgba(21,128,61,0.14)] dark:bg-[#4ade80] dark:shadow-[0_0_0_4px_rgba(74,222,128,0.18)]" />
              Available immediately. Full-time from July 2027, part-time and internships during
              term.
            </p>
          </div>

          <a
            href="Mahmoud-Elsayed-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-5 inline-flex items-center justify-center overflow-hidden rounded-[50px] p-[2px] shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-[400ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:-translate-y-[3px] hover:scale-[1.04] hover:shadow-[0_0_30px_rgba(6,182,212,0.6),0_0_50px_rgba(59,130,246,0.3)]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[200%] animate-glowSpin bg-[conic-gradient(from_0deg,transparent_0%,transparent_40%,#06b6d1_50%,#3b82f6_60%,transparent_70%)]"
            />

            <span className="relative z-[1] flex items-center gap-3 rounded-[50px] bg-[rgba(10,15,30,0.9)] px-[30px] py-3 backdrop-blur-[12px] transition-colors duration-300 group-hover:bg-[rgba(15,23,42,0.85)]">
              <span className="text-[0.95rem] font-bold uppercase tracking-[0.5px] text-[#e2e8f0] transition-colors duration-300 group-hover:text-white group-hover:[text-shadow:0_0_8px_rgba(255,255,255,0.6)]">
                Download CV
              </span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
                className="size-[18px] text-[#e2e8f0] transition-all duration-300 group-hover:-rotate-[8deg] group-hover:scale-115 group-hover:translate-x-[3px] group-hover:text-[#06b6d1]"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
