import { useEffect, useRef, useState } from "react";

const EMAIL = "mahmoud.elsayed.frontend@gmail.com";
const GITHUB = "https://github.com/mahmoud51321";
const LINKEDIN = "https://www.linkedin.com/in/mahmoud-elsayed-frontend";
const CV = "Mahmoud-Elsayed-CV.pdf";
const srcOf = (name) => (typeof window !== "undefined" && window.__IMG && window.__IMG[name]) || name;

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[900ms] ease-out will-change-transform ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Arrow({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4 12L12 4M12 4H6M12 4v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
      {children}
    </span>
  );
}

function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between px-6 sm:px-8">
        <a href="#top" className="whitespace-nowrap font-display text-[17px] tracking-tight text-ivory sm:text-[19px]">
          Mahmoud Elsayed
        </a>
        <nav className="flex items-center gap-3.5 text-[12px] text-muted sm:gap-8 sm:text-[13px]">
          <a href="#work" className="transition-colors hover:text-ivory">Work</a>
          <a href="#about" className="transition-colors hover:text-ivory">About</a>
          <a href="#contact" className="transition-colors hover:text-ivory">Contact</a>
          <a
            href={CV}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-ivory transition-colors hover:border-brass hover:text-brass"
          >
            CV <Arrow className="h-3 w-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="glow absolute inset-0" aria-hidden="true" />
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1120px] px-6 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <div>
        <Reveal>
          <p className="label flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brass" />
            Front-end developer
            <span className="text-line">/</span>
            Sharqia, Egypt
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 font-display text-[clamp(3.1rem,10vw,6.4rem)] leading-[0.92] tracking-[-0.02em]">
            Mahmoud
            <br />
            <span className="italic text-ivory/90">Elsayed</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 max-w-[46ch] text-[clamp(1.05rem,2.4vw,1.32rem)] leading-[1.55] text-ivory/85">
            I build responsive, multilingual interfaces in React and Tailwind CSS,
            and ship them to production.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.75] text-muted">
            Final-year computer science student at Zagazig University. I built the front end of
            Marbix Group's live corporate site, and I take on client work through the Nafezly
            freelance platform.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-brass"
            >
              See the work
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[14px] text-ivory transition-colors hover:border-brass hover:text-brass"
            >
              Get in touch
            </a>
            <span className="ml-1 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              Open to junior roles and freelance work
            </span>
          </div>
        </Reveal>
        </div>

        <Reveal delay={200} className="hidden lg:block">
          <div className="rounded-xl border border-line bg-ink-2/60 p-6 backdrop-blur-sm">
            <p className="label">Now</p>
            <dl className="mt-4 space-y-4">
              {[
                ["Studying", "Computer science at Zagazig University, final year, graduating 2027"],
                ["Working", "Front-end freelance through the Nafezly platform"],
                ["Open to", "A junior front-end role or an internship, on site in Egypt or remote"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-3 first:border-0 first:pt-0">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">{k}</dt>
                  <dd className="mt-1.5 text-[13.5px] leading-[1.6] text-ivory/80">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        </div>

        <Reveal delay={340}>
          <dl className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {[
              ["5", "languages on the Marbix site, from one translations file"],
              ["3", "paid client projects delivered through Nafezly"],
              ["6", "projects shipped and live, every one linked below"],
            ].map(([n, text]) => (
              <div key={n} className="bg-ink px-5 py-6">
                <dt className="font-display text-[2rem] leading-none text-ivory">{n}</dt>
                <dd className="mt-2 text-[13px] leading-[1.5] text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function SectionHead({ index, title, intro }) {
  return (
    <div className="hairline pt-6">
      <Reveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
          <span className="label">{index}</span>
          <h2 className="font-display text-[clamp(1.9rem,4.4vw,2.7rem)] leading-none tracking-tight">
            {title}
          </h2>
        </div>
        {intro && (
          <p className="mt-4 max-w-[58ch] text-[14.5px] leading-[1.7] text-muted">{intro}</p>
        )}
      </Reveal>
    </div>
  );
}

function Featured() {
  return (
    <Reveal>
      <article className="group mt-10 overflow-hidden rounded-xl border border-line bg-ink-2">
        <a href="https://marbixgroup.com/" target="_blank" rel="noreferrer" className="block">
          <div className="relative aspect-[16/9] overflow-hidden border-b border-line sm:aspect-[16/8]">
            <img
              src={srcOf("work-marbix.webp")}
              alt="Marbix Group website: marble and granite corporate site with a warm living room photo"
              width="1440"
              height="900"
              className="card-img h-full w-full object-cover object-top"
              loading="eager"
            />
          </div>
        </a>
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="label">01 / Featured · Paid client work</p>
            <h3 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.2rem)] leading-tight">
              Marbix Group
            </h3>
            <p className="mt-2 text-[14px] text-brass">
              Corporate website for a marble and granite manufacturer
            </p>
            <p className="mt-5 text-[14.5px] leading-[1.75] text-ivory/80">
              A five-language corporate site with product, factory and gallery pages. I built the
              front end with one teammate and the contact form behind it, then deployed the
              production build to the company's own hosting.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["React", "Vite", "Tailwind CSS v4", "React Router", "Framer Motion", "PHP", "cPanel"].map(
                (t) => <Tag key={t}>{t}</Tag>
              )}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-5 text-[13.5px]">
              <a
                href="https://marbixgroup.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory underline decoration-line decoration-1 hover:decoration-brass hover:text-brass"
              >
                marbixgroup.com <Arrow className="h-3.5 w-3.5" />
              </a>
              <span className="text-faint">October 2026</span>
            </div>
          </div>
          <ul className="space-y-3 border-t border-line pt-6 text-[14px] leading-[1.65] text-muted lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {[
              "Five languages driven by a single translations file, so one edit updates every version.",
              "Entrance and scroll animation with Framer Motion, kept quiet enough to read through.",
              "PHP contact form wired to the company inbox.",
              "Production build deployed to their cPanel hosting.",
            ].map((line) => (
              <li key={line} className="flex gap-3">
                <span className="mt-2 h-px w-3 shrink-0 bg-brass/70" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ shot, alt, name, kicker, meta, body, stack, live, repo, delay = 0, aspect = "aspect-[16/10]" }) {
  return (
    <Reveal delay={delay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ink-2 transition-colors duration-500 hover:border-brass/40">
        <div className={`relative ${aspect} overflow-hidden border-b border-line`}>
          <img
            src={srcOf(shot)}
            alt={alt}
            width="1100"
            height="688"
            className="card-img h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-[1.45rem] leading-tight">{name}</h3>
            {meta && <span className="shrink-0 pt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">{meta}</span>}
          </div>
          <p className="mt-1.5 text-[13px] text-brass">{kicker}</p>
          <p className="mt-4 flex-1 text-[14px] leading-[1.7] text-ivory/75">{body}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {stack.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-[13px]">
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-ivory hover:text-brass">
                Live site <Arrow className="h-3.5 w-3.5" />
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-ivory">
                Code <Arrow className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Work() {
  return (
    <section id="work" className="mx-auto w-full max-w-[1120px] scroll-mt-20 px-6 pt-8 sm:px-8 sm:pt-14">
      <SectionHead
        index="01 / Work"
        title="Selected work"
        intro="Six projects built end to end, plus client work delivered through Nafezly. Every link goes to the live site."
      />
      <Featured />
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <ProjectCard
          shot="work-miora.webp"
          alt="Miora mental wellness platform home page in Arabic"
          name="Miora"
          kicker="Arabic mental wellness platform, team project"
          meta="2026"
          body="A platform with an AI assistant, mood check-ins, journaling and self-assessments. I built the register and login pages, the addiction and awareness content pages and the footer, replaced the article cover images with SVG artwork, and adjusted the home page sections and layout."
          stack={["React 19", "Vite", "Tailwind CSS v4", "React Router", "Framer Motion"]}
          live="https://miora-smoky.vercel.app/"
        />
        <ProjectCard
          shot="work-property.webp"
          alt="Property website home page with a search bar over a modern house photo"
          name="Property"
          kicker="Real estate website"
          meta="Mar 2026"
          body="Three pages with an auto-fading hero carousel, a property search bar, carousels for properties, agents and team members, and a contact form with client-side validation, loading and success states."
          stack={["HTML", "CSS", "JavaScript", "Bootstrap 5", "AOS"]}
          live="https://mahmoud51321.github.io/property-website/"
          repo="https://github.com/mahmoud51321/property-website"
          delay={80}
        />
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          shot="work-gym.webp"
          alt="Fitness club landing page with a dark hero photo"
          name="Fitness Club"
          kicker="Gym landing page"
          meta="Feb 2026"
          body="A single-page site with a full-screen hero, smooth anchor navigation and a collapsible mobile navbar. I cut the image weight by 71%, from 311 KB of JPEG to 90 KB of WebP, and deferred the scripts."
          stack={["HTML", "CSS", "JavaScript", "Bootstrap 5", "AOS"]}
          live="https://mahmoud51321.github.io/gym-website/"
          repo="https://github.com/mahmoud51321/gym-website"
        />
        <ProjectCard
          shot="work-ecom.webp"
          alt="E-commerce storefront with a product grid and category filters"
          name="Storefront"
          kicker="E-commerce interface"
          meta="2026"
          body="Product grid with pricing, category filters and a cart counter. Built to practise state and filtering with plain JavaScript before moving to React."
          stack={["HTML", "CSS", "Bootstrap", "JavaScript"]}
          live="https://mahmoud51321.github.io/E-Commerce-Website/"
          repo="https://github.com/mahmoud51321/E-Commerce-Website"
          delay={80}
        />
        <ProjectCard
          shot="work-restaurant.webp"
          alt="Arabic restaurant landing page with a food photo and yellow accents"
          name="Alakl Albayte"
          kicker="Arabic restaurant landing page"
          meta="2026"
          body="A right-to-left landing page for a home-cooked food restaurant, with menu highlights, opening hours and a table reservation page."
          stack={["HTML", "CSS", "Bootstrap", "RTL"]}
          live="https://mahmoud51321.github.io/Restaurant/"
          repo="https://github.com/mahmoud51321/Restaurant"
          delay={160}
        />
      </div>

      <Reveal>
        <div className="mt-6 rounded-xl border border-line bg-ink-2 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="label">Client work / Nafezly</p>
              <h3 className="mt-3 font-display text-[1.5rem] leading-tight">
                Three freelance projects, June to July 2026
              </h3>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-[1.7] text-muted">
                Small business sites delivered through the Nafezly marketplace, from layout to
                handover.
              </p>
            </div>
            <a
              href="https://nafezly.com/u/mahmoud_elsayed154"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] text-ivory hover:text-brass"
            >
              Profile <Arrow className="h-3.5 w-3.5" />
            </a>
          </div>
          <ul className="mt-6 divide-y divide-line border-t border-line">
            {[
              ["Integrated services company", "Four-section landing page", "https://nafezly.com/portfolio/205506"],
              ["Company profile", "Dark theme one-page site", "https://nafezly.com/portfolio/205510"],
              ["Portfolio website", "Six sections, Bootstrap 5", "https://nafezly.com/portfolio/205500"],
            ].map(([name, desc, url]) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-[14.5px] text-ivory group-hover:text-brass">{name}</span>
                  <span className="flex items-center gap-3 text-[13px] text-muted">
                    {desc}
                    <Arrow className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-[1120px] scroll-mt-20 px-6 pt-20 sm:px-8 sm:pt-28">
      <SectionHead index="02 / About" title="How I work" />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal>
          <div className="space-y-5 text-[15px] leading-[1.85] text-ivory/80">
            <p>
              I'm a front-end developer in Sharqia, Egypt, in my final year of computer science at
              Zagazig University, graduating in 2027.
            </p>
            <p>
              I care about the parts people notice without naming them: pages that open quickly on
              a phone, layouts that hold together at every width, and animation that guides the eye
              instead of showing off. Most of what I build is React and Tailwind CSS, with Bootstrap
              when a project calls for it, and I keep an eye on the weight of every image I ship.
            </p>
            <p>
              Right now I'm looking for a junior front-end role or an internship, and I still take
              on freelance projects.
            </p>
          </div>
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            <div className="bg-ink-2 p-5">
              <p className="label">Education</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-ivory">
                B.Sc. Computer Science
                <br />
                <span className="text-muted">Zagazig University, 2023 to 2027</span>
              </p>
            </div>
            <div className="bg-ink-2 p-5">
              <p className="label">Languages</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-ivory">
                Arabic, native
                <br />
                <span className="text-muted">English, upper-intermediate</span>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="space-y-7">
            {[
              ["Frontend", ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS v4", "Bootstrap 5", "React Router", "Framer Motion", "AOS"]],
              ["Tools", ["Git", "GitHub", "Vite", "Figma", "Chrome DevTools", "cPanel"]],
              ["Practices", ["Responsive, mobile-first layout", "Multilingual interfaces", "Reusable components", "WebP conversion and lazy loading"]],
              ["Backend", ["PHP, for contact forms"]],
            ].map(([group, items]) => (
              <div key={group}>
                <p className="label">{group}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {items.map((i) => <Tag key={i}>{i}</Tag>)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
          {[
            ["NTI Web Designer", "National Telecommunication Institute, final score 92%", "https://mahmoud51321.github.io/Portfolio/certificate/Mahmoud%20Elsayed%20-NTI.pdf"],
            ["Front-End Development", "Mahara-Tech and ITI collaboration, 2025", "https://mahmoud51321.github.io/Portfolio/certificate/Certificate_Mahara-Teck.pdf"],
            ["AI Fundamentals", "British University in Egypt, 12 hours", "https://mahmoud51321.github.io/Portfolio/certificate/BRITISH-UNIVERSITY.pdf"],
          ].map(([title, sub, url]) => (
            <a
              key={title}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="group bg-ink-2 p-5 transition-colors hover:bg-ink-3"
            >
              <p className="flex items-center justify-between text-[14px] text-ivory group-hover:text-brass">
                {title}
                <Arrow className="h-3.5 w-3.5 text-faint group-hover:text-brass" />
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">{sub}</p>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative mt-24 scroll-mt-16 overflow-hidden border-t border-line">
      <div className="glow absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1120px] px-6 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="label">03 / Contact</p>
          <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.4rem,7vw,4.4rem)] leading-[0.98] tracking-tight">
            Let's build something.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.75] text-muted">
            Open to junior front-end roles, internships and freelance projects. Email is the
            fastest way to reach me.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-[14px] font-medium text-ink transition-colors hover:bg-brass"
            >
              {EMAIL}
            </a>
            <a
              href={CV}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 text-[14px] text-ivory transition-colors hover:border-brass hover:text-brass"
            >
              Download CV
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[13.5px] text-muted">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ivory">
              LinkedIn <Arrow className="h-3.5 w-3.5" />
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ivory">
              GitHub <Arrow className="h-3.5 w-3.5" />
            </a>
            <a href="https://wa.me/201032224681" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ivory">
              WhatsApp <Arrow className="h-3.5 w-3.5" />
            </a>
            <a href="tel:+201032224681" className="hover:text-ivory">+20 103 222 4681</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-3 px-6 py-8 text-[12.5px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 Mahmoud Elsayed · محمود السيد</p>
        <p>Built with React and Tailwind CSS, deployed on GitHub Pages.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-ivory">
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
