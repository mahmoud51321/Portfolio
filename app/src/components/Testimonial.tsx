import Reveal from './Reveal'

export default function Testimonial() {
  return (
    <section className="relative pb-[40px] pt-[70px] w800:py-[85px]">
      <Reveal className="mx-auto max-w-[850px] py-[45px] text-center">
        <span className="block font-serif text-[80px] leading-[0.6] text-accent">“</span>

        <p className="mx-auto my-[25px] font-serif text-[clamp(28px,4vw,43px)] leading-[1.25]">
          Great design is not about adding more. It is about making the right things feel
          effortless.
        </p>

        <span className="mx-auto mb-3 mt-[22px] block h-[2px] w-[45px] bg-accent" />

        <small className="text-[9px] tracking-[0.2em] text-muted">MY DESIGN PHILOSOPHY</small>
      </Reveal>
    </section>
  )
}
