import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ActiveLabSection() {
  return (
    <section
      id="lab"
      className="scroll-mt-20 border-b border-white/10 bg-[#0B1324] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <SectionHeader title="Active Lab" />

        <div className="space-y-4 lg:col-span-9">
          {portfolioData.labProjects.map((project) => {
            const isInProgress = project.status === 'In Progress';

            return (
              <article
                key={project.id}
                className="lacquer-panel grid gap-4 p-6 sm:grid-cols-9"
              >
                <div className="sm:col-span-6">
                  <div className="mb-1.5 flex items-center gap-3 font-mono text-xs text-[#7C8698]">
                    <span>{project.pipelineId}</span>
                    <span>·</span>
                    <span className="text-[#A8B2C2]">{project.domain}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#F4EFE6]">
                    {project.title}
                  </h3>

                  <p className="mt-2 max-w-[62ch] text-pretty text-sm leading-relaxed text-[#A8B2C2]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-col items-start justify-between gap-2 sm:col-span-3 sm:items-end sm:text-right">
                  <span
                    className={`font-mono text-xs font-medium ${
                      isInProgress ? 'text-[#F7D4DE]' : 'text-[#A8B2C2]'
                    }`}
                  >
                    {project.status}
                  </span>

                  <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-xs text-[#7C8698] sm:justify-end">
                    {project.plannedStack.map((tech) => (
                      <span key={tech} className="whitespace-nowrap">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
