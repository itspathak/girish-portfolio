import Reveal from './Reveal'

export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-14 lg:mb-20 ${centered ? 'text-center' : ''}`}>
      <span className={`eyebrow ${centered ? 'eyebrow-centered' : ''}`}>{eyebrow}</span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed text-mist-400 ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
