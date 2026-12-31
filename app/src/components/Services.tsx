import { services } from '../data/site'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

export default function Services() {
  return (
    <section id="services" className="relative pb-[40px] pt-[70px] w800:py-[85px]">
      <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] w800:w-[min(100%_-_32px,620px)]">
        <Reveal className="mb-[50px] flex items-end justify-between gap-10 w800:mb-[35px] w800:flex-col w800:items-start">
          <div>
            <SectionNumber>03 / SERVICES</SectionNumber>
            <h2 className="mt-[15px] text-[clamp(45px,5vw,68px)] font-bold leading-[0.98] tracking-[-0.045em]">
              What I can build
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-4 gap-[14px] w1050:grid-cols-2 w520:grid-cols-1">
          {services.map((service) => (
            <Reveal key={service.id} className="h-full">
              <article className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[22px] border border-line bg-surface p-[30px] transition duration-300 hover:-translate-y-[7px] hover:shadow-soft">
                <span className="absolute right-[25px] top-[25px] text-[10px] text-muted">
                  {service.id}
                </span>

                <div className="mb-auto grid size-[50px] place-items-center rounded-[15px] border border-line text-[22px] text-accent">
                  {service.icon}
                </div>

                <h3 className="mb-3 text-[22px] font-bold">{service.title}</h3>

                <p className="max-w-[340px] text-[13px] leading-[1.8] text-muted">
                  {service.description}
                </p>

                <a href="#contact" className="mt-[25px] text-[11px] font-bold text-accent">
                  Discuss a project ↗
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
