import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function SkillsMatrixSection() {
  return (
    <section id="skills" className="border-b border-white/12 bg-black py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-x-5 gap-y-10 px-5 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <SectionHeader index="02 / Capabilities" title="Technical Stack" />

        <div className="col-span-4 border-b border-white/12 md:col-span-8 md:col-start-5">
          {portfolioData.skillCategories.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-4 items-baseline gap-x-5 gap-y-3 border-t border-white/12 py-6 md:grid-cols-8"
            >
              <h3 className="type-subhead col-span-4 text-base text-[#F5F5F2] md:col-span-3">
                {group.category}
              </h3>

              <p className="type-prose col-span-4 text-sm text-[#D4D4D4] sm:text-base md:col-span-5">
                {group.items.join('  /  ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
