import { skills } from '../data/site'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

export default function Skills() {
  return (
    <section id="skills" className="relative pb-[40px] pt-[70px] w800:py-[85px]">
      <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] w800:w-[min(100%_-_32px,620px)]">
        <Reveal className="mb-[50px] flex items-end justify-between gap-10 w800:mb-[35px] w800:flex-col w800:items-start">
          <div>
            <SectionNumber>02 / SKILLS</SectionNumber>
            <h2 className="mt-[15px] text-[clamp(45px,5vw,68px)] font-bold leading-[0.98] tracking-[-0.045em]">
              What I work with
            </h2>
          </div>

          <p className="max-w-[390px] text-[14px] leading-[1.8] text-muted">
            Tools and technologies I use to turn concepts into polished web experiences.
          </p>
        </Reveal>

        <div className="grid grid-cols-4 gap-[14px] w1050:grid-cols-2 w520:grid-cols-1">
          {skills.map((skill) => (
            <Reveal key={skill.id} delay={skill.id === '03' ? 220 : 0} className="h-full">
              <article className="flex h-full flex-col rounded-[20px] border border-line bg-surface p-[26px] transition duration-300 hover:-translate-y-[6px] hover:border-[color-mix(in_srgb,var(--accent)_50%,var(--line))] hover:shadow-soft">
                <div className="text-[10px] tracking-[0.1em] text-accent">{skill.id}</div>

                <h3 className="mb-[10px] mt-9 text-[19px] font-bold">{skill.title}</h3>

                <p className="min-h-[68px] text-[12px] leading-[1.7] text-muted w520:min-h-0">
                  {skill.description}
                </p>

                <small className="mt-[22px] block border-t border-line pt-[14px] text-[12px] font-semibold text-accent">
                  {skill.used}
                </small>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
