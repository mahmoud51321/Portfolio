import { clientWork } from '../data/site'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

export default function ClientWork() {
  return (
    <Reveal className="mt-[46px] rounded-3xl border border-line bg-surface p-[26px] w600:p-5">
      <div className="flex flex-wrap items-start justify-between gap-[18px]">
        <div>
          <SectionNumber>CLIENT WORK / NAFEZLY</SectionNumber>
          <h3 className="mt-[10px] text-[clamp(20px,2.4vw,26px)] font-bold">
            Three freelance projects, June to July 2026
          </h3>
        </div>

        <a
          href="https://nafezly.com/u/mahmoud_elsayed154"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-[15px] py-[10px] text-[12px] font-bold text-ink transition duration-[250ms] hover:border-accent hover:text-accentDark"
        >
          Nafezly profile ↗
        </a>
      </div>

      <p className="mt-[10px] max-w-[560px] text-[12.5px] leading-[1.7] text-muted">
        Small business sites delivered through the Nafezly marketplace, from layout to handover.
      </p>

      <div className="mt-[22px] grid grid-cols-3 gap-3 w900:grid-cols-1">
        {clientWork.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="grid gap-1 rounded-2xl border border-line bg-bg p-4 transition duration-[250ms] hover:-translate-y-[2px] hover:border-accent"
          >
            <strong className="text-[13px]">{item.title}</strong>
            <span className="text-[11.5px] text-muted">{item.note}</span>
            <i className="mt-1.5 text-[11px] font-bold not-italic text-accentDark">View ↗</i>
          </a>
        ))}
      </div>
    </Reveal>
  )
}
