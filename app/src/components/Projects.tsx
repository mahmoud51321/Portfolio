import { useState } from 'react'
import { projectFilters, projects, type ProjectCategory } from '../data/site'
import ClientWork from './ClientWork'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

type Filter = 'all' | ProjectCategory

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const visibleProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="relative pb-[40px] pt-[70px] w800:py-[85px]">
      <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] w800:w-[min(100%_-_32px,620px)]">
        <Reveal className="mb-[50px] flex items-end justify-between gap-10 w800:mb-[35px] w800:flex-col w800:items-start">
          <div>
            <SectionNumber>05 / PROJECTS</SectionNumber>
            <h2 className="mt-[15px] text-[clamp(45px,5vw,68px)] font-bold leading-[0.98] tracking-[-0.045em]">
              Selected work
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {projectFilters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full border px-[13px] py-[9px] text-[10px] transition ${
                  activeFilter === filter.value
                    ? 'border-ink bg-ink text-bg'
                    : 'border-line bg-transparent text-muted hover:border-ink hover:bg-ink hover:text-bg'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* A new key on the grid restarts the fade-up when the filter changes. */}
        <div key={activeFilter} className="grid grid-cols-2 gap-4 w800:grid-cols-1">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 60}
              className={`animate-fadeUp ${project.featured ? 'col-span-full' : ''}`}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <ClientWork />
      </div>
    </section>
  )
}
