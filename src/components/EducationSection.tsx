import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-white/10 bg-[#09101E] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <SectionHeader title="Education" japanese="学歴" />

        <div className="border-b border-white/10 lg:col-span-9">
          {portfolioData.education.map((edu, index) => (
            <article
              key={edu.id}
              className="grid gap-3 border-t border-white/10 py-6 sm:grid-cols-9"
            >
              <div className="flex items-start gap-3 sm:col-span-6">
                <span
                  aria-hidden="true"
                  className={`mt-2 h-2 w-2 shrink-0 ${
                    index === 0 ? 'bg-[#D6453A]' : 'bg-[#7C8698]'
                  }`}
                />
                <div>
                  <h3 className="text-lg font-semibold text-[#F4EFE6]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm text-[#A8B2C2]">{edu.degree}</p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-1 font-mono text-xs tabular-nums sm:col-span-3 sm:items-end sm:text-right">
                <span className="text-[#F4EFE6]">{edu.period}</span>
                <span className="text-[#A8B2C2]">{edu.statusOrGrade}</span>
                {edu.score && <span className="text-[#7C8698]">{edu.score}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
