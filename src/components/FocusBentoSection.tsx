import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function FocusBentoSection() {
  const { profile, focusTracks } = portfolioData;

  return (
    <section
      id="focus"
      className="relative overflow-hidden border-b border-white/12 bg-black py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-x-5 gap-y-10 px-5 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <SectionHeader index="01 / Focus" title="Profile &amp; Direction" />

        <div className="relative col-span-4 md:col-span-8 md:col-start-5">
          <p className="type-editorial text-2xl leading-snug text-[#F5F5F2] sm:text-3xl lg:text-[2.15rem]">
            {profile.summary}
          </p>

          <div className="relative mt-14 border-t border-white/12 pt-10">
            {/* Subtle neutral ambient glow behind glass panels */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 left-1/2 h-56 w-3/4 -translate-x-1/2 rounded-full bg-white/[0.045] blur-[90px]"
            />

            <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
              {focusTracks.map((track) => (
                <article
                  key={track.id}
                  className="smoky-glass flex flex-col justify-between space-y-5 p-6 sm:p-7"
                >
                  <div className="space-y-4">
                    <div>
                      <p className="type-index">{track.subtitle}</p>
                      <h3 className="type-subhead mt-2 text-xl text-[#F5F5F2]">
                        {track.title}
                      </h3>
                    </div>

                    <p className="type-prose text-sm sm:text-base">
                      {track.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-white/12 pt-4">
                    {track.points.map((point) => (
                      <li
                        key={point}
                        className="type-prose text-sm text-[#D4D4D4]"
                      >
                        — {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
