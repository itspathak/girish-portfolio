import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-y border-edge bg-ink-900/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="Skills"
          title="A Toolkit Built for Real Products."
          description="Organized the way I actually use it: frameworks for building, design skills for shaping, and application experience for shipping complex software."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08} className="h-full">
              <div className="card card-hover flex h-full flex-col p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-400/25 bg-brand-400/[.08]">
                    <group.icon size={18} className="text-brand-300" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{group.title}</h3>
                    <p className="text-xs text-mist-500">{group.blurb}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="chip !px-2.5 !py-1 text-[12.5px]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
