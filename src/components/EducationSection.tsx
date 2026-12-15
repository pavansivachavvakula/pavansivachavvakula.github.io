import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-white/12 bg-black py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-x-5 gap-y-10 px-5 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <SectionHeader index="05 / Education" title="Academic Record" />

        <div className="col-span-4 border-b border-white/12 md:col-span-8 md:col-start-5">
          {portfolioData.education.map((edu) => (
            <article
              key={edu.id}
              className="grid grid-cols-4 gap-x-5 gap-y-3 border-t border-white/12 py-7 md:grid-cols-8"
            >
              <div className="col-span-4 md:col-span-5">
                <h3 className="type-subhead text-lg text-[#F5F5F2]">
                  {edu.institution}
                </h3>
                <p className="type-prose mt-1.5 text-sm text-[#D4D4D4]">
                  {edu.degree}
                </p>
              </div>

              <div className="col-span-4 flex flex-col items-start gap-1.5 md:col-span-3 md:items-end md:text-right">
                <span className="type-index text-[#F5F5F2]">{edu.period}</span>
                <span className="type-index text-[#A3A3A3]">
                  {edu.statusOrGrade}
                </span>
                {edu.score && (
                  <span className="type-index text-[#737373]">{edu.score}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
