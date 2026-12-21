import Reveal from './Reveal'

function SectionHeading({ eyebrow, title, description, align = 'left', light = false, children }) {
  const centered = align === 'center'

  return (
    <Reveal className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`text-xs font-bold tracking-[0.22em] uppercase ${light ? 'text-cyan' : 'text-tech'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${light ? 'text-white/65' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
      {children}
    </Reveal>
  )
}

export default SectionHeading
