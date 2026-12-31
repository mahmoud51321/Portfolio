import type { Project } from '../data/site'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { featured } = project

  return (
    <article className="flex min-w-0 flex-col">
      <div
        className={`group relative overflow-hidden rounded-[22px] border border-line ${
          featured ? 'h-[430px] w900:h-[300px] w600:h-[220px]' : 'h-[330px] w800:h-[290px]'
        }`}
      >
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          decoding="async"
          className={`block h-full w-full object-cover object-top transition-transform duration-[400ms] group-hover:scale-105 ${
            featured ? 'w900:object-contain' : ''
          }`}
        />
      </div>

      <div className="px-[5px] pb-[10px] pt-5">
        <div
          className={
            featured ? 'flex flex-col items-start gap-1.5' : 'flex items-baseline gap-3'
          }
        >
          <span className="text-[10px] tracking-[0.14em] text-accentDark">{project.index}</span>
          <h3 className="text-[20px] font-bold">{project.title}</h3>
        </div>

        {project.sub && (
          <p className="mb-[15px] mt-2 max-w-[720px] text-[12px] text-muted">{project.sub}</p>
        )}

        {project.points && (
          <ul className="mb-4 mt-2 max-w-[760px] list-disc pl-[18px] text-[12px] leading-[1.8] text-muted marker:text-accentDark [&>li]:mb-1">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {project.description && (
          <p className="mb-[15px] mt-2 text-[12px] text-muted">{project.description}</p>
        )}

        <div className="mb-4 mt-0 flex flex-wrap justify-start gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-[13px] py-[6px] text-[11px] tracking-[0.04em] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] text-muted">
          <span>{project.note}</span>

          <span className="flex items-center gap-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] font-bold text-ink transition-colors duration-300 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </article>
  )
}
