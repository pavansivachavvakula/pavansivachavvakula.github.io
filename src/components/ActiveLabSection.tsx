import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ActiveLabSection() {
  return (
    <section
      id="lab"
      className="relative overflow-hidden border-b border-white/12 bg-black py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-x-5 gap-y-10 px-5 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <SectionHeader index="04 / Active Lab" title="In Pipeline" />

        <div className="relative col-span-4 md:col-span-8 md:col-start-5">
          {/* Subtle neutral ambient glow behind glass panels */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[100px]"
          />

          <div className="relative space-y-4">
            {portfolioData.labProjects.map((project) => (
              <article
                key={project.id}
                className="smoky-glass grid grid-cols-4 gap-x-5 gap-y-3 p-6 sm:p-7 md:grid-cols-8"
              >
                <div className="col-span-4 md:col-span-5">
                  <div className="mb-2 flex items-center gap-4">
                    <span className="type-index">{project.pipelineId}</span>
                    <span className="type-index text-[#D4D4D4]">
                      {project.domain}
                    </span>
                  </div>

                  <h3 className="type-subhead text-lg text-[#F5F5F2]">
                    {project.title}
                  </h3>

                  <p className="type-prose mt-2 text-sm">{project.summary}</p>
                </div>

                <div className="col-span-4 flex flex-col items-start justify-between gap-3 md:col-span-3 md:items-end md:text-right">
                  <span className="type-index text-[#F5F5F2]">
                    {project.status}
                  </span>

                  <p className="type-index text-[#737373]">
                    {project.plannedStack.join(' / ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
