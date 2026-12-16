import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function SkillsMatrixSection() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-white/10 bg-[#0B1324] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <SectionHeader title="Technical Stack" japanese="技術" />

        <div className="border-b border-white/10 lg:col-span-9">
          {portfolioData.skillCategories.map((group) => (
            <div
              key={group.id}
              className="grid gap-3 border-t border-white/10 py-5 sm:grid-cols-9 sm:items-baseline"
            >
              <h3 className="text-base font-semibold text-[#F4EFE6] sm:col-span-3">
                {group.category}
              </h3>

              <p className="text-sm text-[#A8B2C2] sm:col-span-6 sm:text-base">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
